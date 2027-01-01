import { Controller, Get, NotImplementedException, Param } from "@nestjs/common";
import { ObjectIdPipe } from "../../common/pipes/object-id.pipe.js";

@Controller("doctors")
export class DoctorsController {
  @Get()
  list() {
    throw new NotImplementedException();
  }

  @Get(":id")
  findOne(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }

  @Get(":id/availability")
  availability(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }
}
