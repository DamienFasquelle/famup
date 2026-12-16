import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import {ConfigModule} from "@nestjs/config";
import {envSchema} from "./platform/config/env.js";

@Module({
  imports: [
      ConfigModule.forRoot({
        isGlobal: true,
        validationSchema: envSchema
      })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
