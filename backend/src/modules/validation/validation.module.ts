import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ValidationService } from './services/validation.service';
import { ValidationController } from './controllers/validation.controller';

@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
    }),
  ],
  providers: [ValidationService],
  controllers: [ValidationController],
  exports: [ValidationService],
})
export class ValidationModule {}
