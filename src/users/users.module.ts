import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entities';

@Module({
  providers: [UsersService],
  controllers: [UsersController],
  imports: [AuthModule, TypeOrmModule.forFeature([User])]
})
export class UsersModule {}
