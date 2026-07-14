import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongoMemoryServer } from 'mongodb-memory-server';

@Injectable()
export class MemoryMongoService implements OnModuleDestroy {
  private readonly logger = new Logger(MemoryMongoService.name);
  private server: MongoMemoryServer | null = null;

  constructor(private readonly config: ConfigService) {}

  async resolveUri(): Promise<string> {
    const configured = this.config.get<string>('MONGODB_URI');
    const useMemory =
      this.config.get<string>('USE_MEMORY_DB') === 'true' ||
      configured === 'memory' ||
      !configured;

    if (!useMemory && configured) {
      return configured;
    }

    this.server = await MongoMemoryServer.create();
    const uri = this.server.getUri('padlhub_trial');
    this.logger.log(`Using in-memory MongoDB at ${uri}`);
    return uri;
  }

  async onModuleDestroy() {
    if (this.server) {
      await this.server.stop();
      this.server = null;
    }
  }
}
