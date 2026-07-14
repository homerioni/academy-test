import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MemoryMongoService } from './memory-mongo.service';

@Global()
@Module({
  providers: [MemoryMongoService],
  exports: [MemoryMongoService],
})
export class MemoryMongoModule {}

@Global()
@Module({
  imports: [
    MemoryMongoModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule, MemoryMongoModule],
      inject: [ConfigService, MemoryMongoService],
      useFactory: async (
        config: ConfigService,
        memoryMongo: MemoryMongoService,
      ) => ({
        uri: await memoryMongo.resolveUri(),
      }),
    }),
  ],
})
export class DatabaseModule {}
