import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entities';

@Module({
  providers: [AuthService],
  controllers: [AuthController],
  imports: [JwtModule.register({secret: 'mysecretkey', signOptions: {expiresIn: '1h'}}, ), TypeOrmModule.forFeature([User])],
  exports: [JwtModule]
})
export class AuthModule {}
