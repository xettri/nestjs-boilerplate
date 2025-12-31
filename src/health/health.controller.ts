import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';

@Controller('health')
export class HealthController {
  constructor(private service: HealthService) { }

  @Get()
  index() {
    return "Working";
  }

  @Get('db')
  checkDb() {
    return this.service.db();
  }
}
