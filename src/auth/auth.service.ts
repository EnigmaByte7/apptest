import { BadRequestException, ImATeapotException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entities';
import { Repository } from 'typeorm';
import { RegisterBodyDto } from './dto/register-body.dto';
import bcrypt from 'bcrypt'
import { LoginBody } from './dto/login-body.dto';


@Injectable()
export class AuthService {
    constructor(@InjectRepository(User) private readonly userRepository: Repository<User>, private readonly jwtService: JwtService) { } //now we have access to the user repository

    async completeLogin(body: LoginBody){
        const user = await this.userRepository.findOne({
            where: {
                email: body.email
            }
        })

        if(user){
            const check = await bcrypt.compare(body.password, user.password)
            console.log(body);
            
            if(check) {
                const payload  = {
                    name: user.name,
                    email: user.email,
                    phone: user.phone
                }
                const token = this.jwtService.sign(payload)
                console.log(token);
                
                return {token}
            }
            else {
                throw new UnauthorizedException()
            }
        }
        else {
            throw new NotFoundException()
        }
    }

    async register(body: RegisterBodyDto){
        const user = await this.userRepository.findOneBy({email: body.email})
        if(user) {
            throw new BadRequestException()
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(body.password, salt)
        const newUser = new User()
        newUser.email = body.email
        newUser.name = body.name
        newUser.password = hashedPassword
        newUser.phone = body.password
        newUser.roll = body.roll
        
        try { 
            return await this.userRepository.save(newUser)
        }
        catch(e){
            console.log(e);
            throw new ImATeapotException()
        }
    }
}
