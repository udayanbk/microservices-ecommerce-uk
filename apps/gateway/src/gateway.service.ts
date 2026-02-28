import { LoggerService } from '@ecom/logger';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GatewayService {
  constructor (private readonly logger: LoggerService) {

  }
  getHello(): string {
    // return 'Hello World!';
    this.logger.log('Gateway received request', 'GatewayService');
    return 'Hello from Gateway';
  }
}
