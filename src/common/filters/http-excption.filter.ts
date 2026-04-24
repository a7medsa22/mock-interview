import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('GlobalException');

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}
  catch(exception: HttpException, host: ArgumentsHost) {
    const { httpAdapter } = this.httpAdapterHost;

    const ctx = host.switchToHttp();

    let message, errorName, httpStatus;

    if (exception instanceof HttpException) {
      httpStatus = exception.getStatus();
      const res = exception.getResponse() as any;

      message = res.message || exception.message;
      errorName = res.error || exception.name;
    } else {
      httpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
      errorName = 'InternalServerError';
    }

    const responseBody = {
      status: false,
      statusCode: httpStatus,
      errorName,
      message: Array.isArray(message) ? message : [message],
      timeStamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(ctx.getRequest()),
    };

    this.logger.error(
      `
            ${ctx.getRequest().method} ${ctx.getRequest().url} - Status:${httpStatus}`,
      exception instanceof Error ? exception.stack : exception,
    );
    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }
}
