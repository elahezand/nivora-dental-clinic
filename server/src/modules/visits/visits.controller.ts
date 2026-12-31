import { Body, Controller, Delete, Get, Header, Inject, Put, Req } from "@nestjs/common";
import type { Request } from "express";
import { Auth } from "../../common/decorators/auth.decorator.js";
import { ZodValidationPipe } from "../../common/pipes/zod-validation.pipe.js";
import { requestSchema, type VisitRequest } from "./visit.dto.js";
import { VisitsService } from "./visits.service.js";

@Controller("visits/current")
@Auth()
export class VisitsController {
  constructor(@Inject(VisitsService) private readonly visits: VisitsService) {}

  @Get()
  @Header("Cache-Control", "private, no-store")
  async get(@Req() req: Request) {
    return { success: true, data: await this.visits.get(req.user!.id) };
  }

  @Put()
  @Header("Cache-Control", "private, no-store")
  async save(@Req() req: Request, @Body(new ZodValidationPipe(requestSchema)) body: VisitRequest) {
    return { success: true, data: await this.visits.save(req.user!.id, body) };
  }

  @Delete()
  @Header("Cache-Control", "private, no-store")
  async cancel(@Req() req: Request) {
    await this.visits.cancel(req.user!.id);
    return { success: true, data: null };
  }
}
