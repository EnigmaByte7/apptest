import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entities';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private userRepository : Repository<User>) {} //now we have access to the user repository

    async getUser(id: string) : Promise<User | null> {
        const user = await this.userRepository.findOneBy({id: Number(id)})
        if(user) return user;
        throw new NotFoundException('user not found')
    }
}
