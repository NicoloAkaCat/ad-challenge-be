/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  Logger,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { ZodSerializationException } from 'nestjs-zod';
import { ZodError } from 'zod';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter extends BaseExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      if (exception instanceof ZodSerializationException) {
        const zodError = exception.getZodError();
        if (zodError instanceof ZodError) {
          this.logger.error(`ZodSerializationException: ${zodError.message}`);
        }
      }
      return response
        .status(exception.getStatus())
        .json(exception.getResponse());
    }

    const status: number =
      Number(exception?.status) ||
      Number(exception?.statusCode) ||
      HttpStatus.INTERNAL_SERVER_ERROR;
    const message: string =
      String(exception?.message) || 'Internal server error';

    return response.status(status).json({
      statusCode: status,
      message: message,
    });
  }
}
