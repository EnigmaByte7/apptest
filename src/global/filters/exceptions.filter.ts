import { ExceptionFilter, ArgumentsHost,Catch } from "@nestjs/common";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    response.status(500).json({
      success: false,
      message: exception instanceof Error ? exception.message : 'Unknown error',
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
