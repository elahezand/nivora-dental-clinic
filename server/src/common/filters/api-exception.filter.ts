import { Catch, HttpException, NotFoundException, type ArgumentsHost, type ExceptionFilter } from "@nestjs/common"
import type { Request, Response } from "express"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import multer from "multer"
import { pino } from "pino"
import { ZodError } from "zod"
import { IS_DEV } from "../../config/env.js"
import { AppError } from "../utils/app-error.js"
import { MAX_IMAGE_SIZE } from "../interceptors/upload.interceptor.js"
import { zodErrors } from "../pipes/zod-validation.pipe.js"

const logger = pino({ name: "api" })

const toAppError = (error: unknown, req: Request): AppError => {
    if (error instanceof AppError) return error
    if (error instanceof NotFoundException) return new AppError(`Not found: ${req.method} ${req.path}`, 404)
    if (error instanceof HttpException) {
        if (error.getStatus() === 400 && error.message.startsWith("Failed to decode param")) {
            return new AppError("Invalid URL encoding", 400)
        }
        return new AppError(error.message, error.getStatus())
    }
    if (error instanceof URIError && "status" in error && error.status === 400) {
        return new AppError("Invalid URL encoding", 400)
    }
    if (error instanceof Error && "type" in error) {
        switch (error.type) {
            case "charset.unsupported":
            case "encoding.unsupported":
                return new AppError("Unsupported media type", 415)
            case "entity.too.large":
                return new AppError("Payload too large", 413)
            case "entity.parse.failed":
                return new AppError("Invalid JSON", 400)
        }
    }
    if (error instanceof ZodError) return new AppError("Please check the form", 422, zodErrors(error))
    if (error instanceof mongoose.Error.ValidationError) {
        const errors = Object.fromEntries(Object.entries(error.errors).map(([field, e]) => [field, e.message]))
        return new AppError("Please check the form", 422, errors)
    }
    if (error instanceof mongoose.Error.CastError) return new AppError(`Invalid ${error.path}`, 400)
    if (error instanceof multer.MulterError) {
        const message = error.code === "LIMIT_FILE_SIZE" ? `Image must be under ${MAX_IMAGE_SIZE / 1024 / 1024} MB` : error.message
        return new AppError(message, 422, error.field ? { [error.field]: message } : undefined)
    }
    if (error instanceof jwt.JsonWebTokenError) return new AppError("Your session has expired", 401)
    if (typeof error === "object" && error && "code" in error && error.code === 11000) {
        const field = Object.keys((error as { keyValue?: object }).keyValue ?? {})[0] ?? "field"
        return new AppError(`This ${field} is already used`, 409, { [field]: `This ${field} is already used` })
    }
    const unknown = new AppError(error instanceof Error ? error.message : "Something went wrong", 500)
    unknown.stack = error instanceof Error ? error.stack : undefined
    return unknown
}

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(error: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp()
    const req = http.getRequest<Request>()
    const res = http.getResponse<Response>()
    if (res.headersSent) return res.end()
    res.set("Cache-Control", "no-store")
    const appError = toAppError(error, req)
    const status = Number.isInteger(appError.status) && appError.status >= 400 && appError.status <= 599
        ? appError.status : 500
    if (status >= 500) {
        logger.error({ method: req.method, route: req.route?.path, status,
            errorType: error instanceof Error ? error.name : "UnknownError" }, "Request failed")
    }
    const hideDetails = status >= 500 && !IS_DEV
    res.status(status).json({
        success: false,
        message: hideDetails ? "Something went wrong" : appError.message,
        ...(!hideDetails && appError.errors ? { errors: appError.errors } : {}),
    })
  }
}
