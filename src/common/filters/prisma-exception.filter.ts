import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Prisma } from 'src/generated/prisma/client';

@Catch()
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    /**
     * 1️⃣ Se for HttpException, respeita exatamente o que veio do service
     */
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const responseBody = exception.getResponse();

      return response.status(status).json(
        typeof responseBody === 'string'
          ? { statusCode: status, message: responseBody }
          : responseBody
      );
    }

    /**
     * 2️⃣ Prisma Known Errors
     */
    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      let status = HttpStatus.BAD_REQUEST;
      let message = 'Erro de banco de dados';

      switch (exception.code) {
        case 'P2002':
          status = HttpStatus.CONFLICT;
          message = 'Registro duplicado';
          break;

        case 'P2025':
          status = HttpStatus.NOT_FOUND;
          message = 'Registro não encontrado';
          break;

        case 'P2003':
          status = HttpStatus.BAD_REQUEST;
          message = 'Violação de chave estrangeira';
          break;
      }

      return response.status(status).json({
        statusCode: status,
        error: 'PrismaError',
        code: exception.code,
        message,
      });
    }

    /**
     * 3️⃣ Erro inesperado
     */
    console.error(exception);

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      error: 'InternalServerError',
      message: 'Erro interno inesperado',
    });
  }
}
