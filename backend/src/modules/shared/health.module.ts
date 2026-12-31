import { Controller, Get, Module } from '@nestjs/common';
import { Public } from './auth';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('health')
@ApiTags('Health')
class HealthController {
  @Public() @Get() @ApiOperation({ summary: 'Check API health' })
  getHealth() {
    return { status: 'ok', service: 'gadget-galaxy-api' };
  }
}

@Module({ controllers: [HealthController] })
export class HealthModule {}
