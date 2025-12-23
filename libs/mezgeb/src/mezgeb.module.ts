import { Module } from '@nestjs/common';
import { AuditClientModule } from './mezgeb/client/client.module';

@Module({
  imports: [
    AuditClientModule
  ],
  providers: [],
  exports: [],
})
export class MezgebModule {}
