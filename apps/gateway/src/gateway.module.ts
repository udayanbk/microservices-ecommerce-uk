import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { ConfigModule } from '@ecom/config';
import { LoggerModule } from '@ecom/logger';
import { RequestIdMiddleware } from './middleware/request-id.middleware';

@Module({
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: {mount: true}
    }),
    ConfigModule, 
    LoggerModule
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
