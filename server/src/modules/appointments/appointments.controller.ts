import { Controller, Get, NotImplementedException, Param, Patch, Post } from "@nestjs/common";
import { Auth } from "../../common/decorators/auth.decorator.js";
import { ObjectIdPipe } from "../../common/pipes/object-id.pipe.js";

@Controller("appointments")
export class AppointmentsController {
  @Post()
  @Auth()
  create() {
    throw new NotImplementedException();
  }

  @Get("my")
  @Auth()
  mine() {
    throw new NotImplementedException();
  }

  @Get(":id")
  @Auth()
  findOne(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }

  @Patch(":id/cancel")
  @Auth()
  cancel(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }

  @Patch(":id/reschedule")
  @Auth()
  reschedule(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }

  @Patch(":id/status")
  @Auth("admin")
  updateStatus(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }
}
