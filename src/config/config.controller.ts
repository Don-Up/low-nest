import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ConfigService } from './config.service';
import { Config } from './config.service'; // Import the Config type

@Controller('config')
export class ConfigController {
  constructor(private readonly configService: ConfigService) {}

  @Post()
  create(@Body() body: { id: string; components: any[] }): Config {
    // Explicitly define return type
    return this.configService.create(body);
  }

  @Get()
  findAll() {
    return this.configService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.configService.findOne(id);
  }
}
