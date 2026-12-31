import { VisitsModule } from "./modules/visits/visits.module.js";
import { Module } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { AuthModule } from "./modules/auth/auth.module.js";
import { DatabaseModule } from "./database/database.module.js";
import { ApiExceptionFilter } from "./common/filters/api-exception.filter.js";

@Module({
  imports: [DatabaseModule, AuthModule, VisitsModule],
  providers: [{ provide: APP_FILTER, useClass: ApiExceptionFilter }],
})
export class AppModule {}
