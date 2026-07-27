import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { message: string; success: boolean } {
    return {
      message: "hello world 🌎",
      success: true
    };
  }
}
