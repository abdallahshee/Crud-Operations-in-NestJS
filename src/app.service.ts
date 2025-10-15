// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class AppService {
//   getHello(): string {
//     return 'Hello World!';
//   }
//   getSalaam(): string {
//     return 'Salaam Alaikum';
//   }
// }

import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getSalaam(): string {
    return 'Salaam Alaikum my Rahimma!';
  }
  
}

