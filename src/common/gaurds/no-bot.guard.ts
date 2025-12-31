import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class NoBotGuard implements CanActivate {
  private readonly botPatterns = [
    /bot/i,
    /crawl/i,
    /spider/i,
    /scrapy/i,
    /python/i,
    /curl/i,
    /wget/i,
    /httpclient/i,
    /postman/i,
    /axios/i,
    /fetch/i,
    /node/i,
  ];

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();

    const url = req.originalUrl;
    const allowList = ['/health', '/webhook'];
    if (allowList.some((path) => url.startsWith(path))) {
      return true;
    }
    const userAgent = req.headers['user-agent'];

    if (
      process.env.NODE_ENV !== 'production' &&
      userAgent?.includes('Postman')
    ) {
      return true;
    }

    // ❌ No User-Agent at all → likely bot
    if (!userAgent) {
      throw new ForbiddenException('Bot access is not allowed');
    }

    // ❌ Matches known bot patterns
    for (const pattern of this.botPatterns) {
      if (pattern.test(userAgent)) {
        throw new ForbiddenException('Bot access is not allowed');
      }
    }

    return true;
  }
}
