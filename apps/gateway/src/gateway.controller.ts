import { Controller, Get } from '@nestjs/common';
import { GatewayService } from './gateway.service';
import { LoggerService } from '@ecom/logger';
import { HttpClientService } from 'libs/common/src/http-client.service';

@Controller()
export class GatewayController {
  constructor(
    private readonly gatewayService: GatewayService,
    private readonly logger: LoggerService,
    private readonly httpClient: HttpClientService
  ) { }

  @Get()
  getHello(): string {
    return this.gatewayService.getHello();
  }

  @Get("orders")
  async createOrder() {
    this.logger.log("Calling order service");

    const result = await this.httpClient.post(
      "http://localhost:3001/orders",
      {}
    );

    return result.data;
  }
}
