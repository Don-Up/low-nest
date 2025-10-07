import { Injectable } from '@nestjs/common';

export interface Config {
  id: string;
  components: any[]; // e.g., [{ type: 'input', label: 'Name' }]
}

@Injectable()
export class ConfigService {
  private configs: Config[] = [];

  create(config: Config): Config {
    this.configs.push(config);
    return config;
  }

  findAll(): Config[] {
    return this.configs;
  }

  findOne(id: string): Config | undefined {
    return this.configs.find((c) => c.id === id);
  }
}
