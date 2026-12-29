import type { CanActivate, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";
import type { Role } from "../../modules/users/schemas/user.schema.js";
import { AppError } from "../utils/app-error.js";

export class RolesGuard implements CanActivate {
  constructor(private readonly roles: Role[]) {}

  canActivate(context: ExecutionContext) {
    const { user } = context.switchToHttp().getRequest<Request>();
    if (!user) throw new AppError("Please log in", 401);
    if (!this.roles.includes(user.role)) throw new AppError("You do not have access", 403);
    return true;
  }
}
