import { Controller, Get, Post, UseGuards, Param, UseInterceptors} from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersGuard } from './guards/users.guard';
import { JwtService } from '@nestjs/jwt';
import { ErrorCatcher } from './interceptors/error.interceptor';

@UseInterceptors(ErrorCatcher)
@UseGuards(UsersGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService, private readonly jwtService: JwtService){}

    @Get(':id')
    getUser(@Param('id') id: string){
        return this.userService.getUser(id)
    }
}
