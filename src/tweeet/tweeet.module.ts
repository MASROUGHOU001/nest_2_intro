import { Module } from '@nestjs/common';
import { TweeetController } from './tweeet.controller';
import { TweeetService } from './tweeet.service';

@Module({
  controllers: [TweeetController],
  providers: [TweeetService]
})
export class TweeetModule {}
