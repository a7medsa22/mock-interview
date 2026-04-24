import { ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { HttpExceptionFilter } from './http-excption.filter';

@Catch()
export class GlobalExceptionFilter extends HttpExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost): void {
    super.catch(exception, host);
  }
}
