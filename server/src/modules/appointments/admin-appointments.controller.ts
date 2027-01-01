import { Controller, Get, NotImplementedException } from "@nestjs/common";
import { Auth } from "../../common/decorators/auth.decorator.js";

@Controller("admin/appointments")
@Auth("admin")
export class AdminAppointmentsController {
  @Get()
  list() {
    throw new NotImplementedException();
  }
}
