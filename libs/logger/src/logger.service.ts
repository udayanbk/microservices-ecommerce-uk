import { Injectable, LoggerService as NestLoggerService } from '@nestjs/common';
import * as winston from 'winston';
import { ClsService } from 'nestjs-cls';
import axios from 'axios';

// const LogstashTransport = require('winston-logstash-transport').LogstashTransport;

@Injectable()
export class LoggerService implements NestLoggerService {
  private logger: winston.Logger;

  constructor(private readonly cls: ClsService) {
    const serviceName = process.env.SERVICE_NAME || 'unknown-service';

    this.logger = winston.createLogger({
      level: 'info',
      defaultMeta: { service: serviceName },
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console(),

        // new LogstashTransport({
        //   // host: 'logstash',
        //   host: 'localhost',
        //   // port: 5044,
        //   port: 6011,
        //   node_name: serviceName,
        // }),
      ],
    });
  }

async log(message: any, context?: string) {
  const requestId = this.cls.get('requestId');
  const logData = {
    service: process.env.SERVICE_NAME || 'unknown',
    requestId,
    level: 'info',
    message,
    context,
    timestamp: new Date().toISOString(),
  };

  console.log(JSON.stringify(logData));

  try {
    await axios.post('http://localhost:6011', logData);
  } catch {}
}

  error(message: any, trace?: string, context?: string) {
    this.logger.error(message, { trace, context });
  }

  warn(message: any, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: any, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: any, context?: string) {
    this.logger.verbose(message, { context });
  }
}