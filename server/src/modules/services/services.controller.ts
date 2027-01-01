import { Controller, Get, NotImplementedException } from "@nestjs/common";

@Controller("services")
export class ServicesController {
  @Get()
  list() {
    throw new NotImplementedException();
  }
}
