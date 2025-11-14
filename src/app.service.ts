import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return ' it is never too late to become what you could have been!';
  }
}
