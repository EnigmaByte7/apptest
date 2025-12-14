import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { LoginBody } from './dto/login-body.dto';
import { JwtService } from '@nestjs/jwt';
import { RegisterBodyDto } from './dto/register-body.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService){}

    @Post('/login')
    getLogin(@Body(ValidationPipe) body : LoginBody) {
        //Implement: pending
        return this.authService.completeLogin(body)
    }

    @Post('register')
     register(@Body(ValidationPipe) body: RegisterBodyDto) {
        return this.authService.register(body);
    }
}
