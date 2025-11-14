import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './dtos/create-user.dtos'; // importe ton DTO
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Profile } from 'src/profile/profile.entity';

@Injectable()
export class UsersService {
  
 constructor(
          @InjectRepository(User)
          private userRepository: Repository<User>,


           @InjectRepository(Profile)
          private profileRepository: Repository<Profile>
 ) {}


 getAllUsers() {
      return this.userRepository.find();
 }

  public async createUser(userDto: CreateUserDTO) {
     
    //create a profile and save it first

    userDto.profile = userDto.profile ?? {};
    

    //create a user object

    let user = this.userRepository.create(userDto);

    return  await this.userRepository.save(user);

  }
}



