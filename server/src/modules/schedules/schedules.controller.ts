import { Controller, NotImplementedException, Param, Patch, Post } from "@nestjs/common";
import { Auth } from "../../common/decorators/auth.decorator.js";
import { ObjectIdPipe } from "../../common/pipes/object-id.pipe.js";

@Controller("schedules")
@Auth("admin")
export class SchedulesController {
  @Post()
  create() {
    throw new NotImplementedException();
  }

  @Patch(":id")
  update(@Param("id", ObjectIdPipe) _id: string) {
    throw new NotImplementedException();
  }
}
