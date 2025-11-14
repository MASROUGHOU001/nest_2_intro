import { IsNotEmpty, IsString, MinLength, MaxLength, IsOptional, IsDate } from "class-validator";


export class CreateProfileDto {

    @IsString({ message: 'First Name must be a string value' })
    @IsOptional()
    @MinLength(3, { message: 'First Name should be at least 3 characters long.' })
    @MaxLength(100)
    firstName?: string;


    @IsString({ message: 'Last Name must be a string value' })

    @IsOptional()
    @MinLength(3, { message: 'Last Name should be at least 3 characters long.' })
    @MaxLength(100)
    lastName?: string;

    @IsOptional()
    @IsString()
    @MaxLength(100)
    gender?: string;


    @IsOptional()
    @IsDate()
    dateOfBirth?: Date;


    @IsOptional()
    @IsString()
    bio?: string;

    @IsOptional()
    @IsString()
    profileImage?: string;

}