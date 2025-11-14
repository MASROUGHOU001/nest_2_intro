import { IsString, IsNotEmpty, MinLength, IsEmail, IsOptional, maxLength, MaxLength } from 'class-validator';
import { CreateProfileDto } from 'src/profile/dto/create-profile.dto';

export class CreateUserDTO {

  

  @IsEmail()
  @IsNotEmpty()
   @MaxLength(100)
  email: string;

 
  @IsNotEmpty()
   @MaxLength(24)
  username: string;

  @IsOptional()
  profile: CreateProfileDto;
  
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(100)
  password: string;
}
