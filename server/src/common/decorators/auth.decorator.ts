import { UseGuards } from "@nestjs/common";
import type { Role } from "../../modules/users/schemas/user.schema.js";
import { AuthGuard, OptionalAuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/roles.guard.js";

export const Auth = (...roles: Role[]) =>
  roles.length ? UseGuards(AuthGuard, new RolesGuard(roles)) : UseGuards(AuthGuard);

export const OptionalAuth = () => UseGuards(OptionalAuthGuard);
