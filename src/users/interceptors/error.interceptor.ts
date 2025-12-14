import { Injectable, NestInterceptor, ExecutionContext, CallHandler, BadGatewayException,  } from "@nestjs/common";
import { Observable,tap,catchError, throwError, map, timestamp } from "rxjs";

@Injectable()
export class ErrorCatcher implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        console.log('before execution...');

        return next.handle().pipe(
            tap(() => console.log('after execution...')),
            catchError(() => throwError(() => new BadGatewayException())),
            map((data) => ({
                success: true,
                data: data,
                timestamp: (new Date()).toISOString()
            }))
        )
        
    }
}