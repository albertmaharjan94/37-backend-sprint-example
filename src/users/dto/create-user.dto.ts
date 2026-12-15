import {
    IsString,
    IsNotEmpty,
    IsEmail,
    MinLength,
    IsOptional,
    IsEnum,
} from "class-validator";


const roles = ['admin', 'user'] as const;
export class CreateUserDto {
    @IsString()
    @IsNotEmpty({ message: "You must enter name" })
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    username: string;

    @IsString()
    @MinLength(6)
    password: string;

    @IsString()
    @IsNotEmpty()
    phoneNumber: string;

    @IsOptional()
    @IsString()
    profilePicture?: string;


    @IsOptional()
    @IsString()
    @IsEnum(roles, { message: "Role must be either 'admin' or 'user'" })
    role?: string;
}
