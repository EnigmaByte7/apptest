import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class UsersGuard implements CanActivate {
  constructor(private readonly jwtService : JwtService){}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const req = context.switchToHttp().getRequest()
    const headers = req.headers
    console.log(headers)

    try {
      const authHeader = headers['authorization'];
      const token = authHeader.split(' ')[1];

      const decoded = this.jwtService.verify(token, {secret: process.env.JWT_SECRET});
      console.log(decoded);
      return true;
    }

    catch (e) {
      console.log(e);
      throw new UnauthorizedException();
      return false;
    }
  }
}
