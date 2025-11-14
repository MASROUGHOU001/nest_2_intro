import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './dtos/create-user.dtos';



@Controller('users')
export class UsersController {
  //  Injection du service ici
  constructor(private  usersService: UsersService) {

  }

 @Get()
  getUsers() {
    return this.usersService.getAllUsers();
  }


  @Post()
  createUser(@Body() user: CreateUserDTO) {
    return this.usersService.createUser(user);
  }
}