import { Module } from "@nestjs/common";
import { AppointmentsController } from "./appointments.controller.js";
import { AdminAppointmentsController } from "./admin-appointments.controller.js";

@Module({ controllers: [AppointmentsController, AdminAppointmentsController] })
export class AppointmentsModule {}
