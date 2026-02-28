import { Injectable } from '@nestjs/common'
import { ulid } from 'ulid'

@Injectable()
export class IdGeneratorService {

  generate(prefix: string): string {
    return `${prefix}_${ulid()}`
  }

}