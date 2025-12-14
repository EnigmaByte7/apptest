import { IsString } from "class-validator";

export class RegisterBodyDto {  
    @IsString()
    name: string;

    @IsString()
    email: string;  

    @IsString()
    password: string;

    @IsString()
    phone: string;

    @IsString()
    roll: string;
}