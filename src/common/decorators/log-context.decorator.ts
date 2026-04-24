import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { LogContextDto } from 'src/modules/log/dto/log-context.dto';

export const LogContext = createParamDecorator(
  async (_: unknown, ctx: ExecutionContext): Promise<LogContextDto> => {

    const request = ctx.switchToHttp().getRequest();

    const user = request.user;

    const rawIp = request.headers['x-forwarded-for']?.split(',')[0].trim() || request.ip || null;
    const ipPc = rawIp?.replace(/^::ffff:/, '') || null;

    const api = `${request.method} ${request.route?.path || request.url
      }`;

    return {
      userId: user?.id,
      userName: user?.username,
      ipRede: null, //será setado no controller
      ipPc,
      api,
    };
  },
);
