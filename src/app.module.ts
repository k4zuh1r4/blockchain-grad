import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/module/auth/auth.module';
import { AuthController } from './auth/controller/auth/auth.controller';
import { AuthService } from './auth/services/auth/auth.service';
import { UsersModule } from './users/module/users/users.module';
import { UsersController } from './users/controller/users/users.controller';
import { UsersService } from './users/services/users/users.service';
import { ContractModule } from './contract/module/contract/contract.module';
import { ContractController } from './contract/controller/contract/contract.controller';
import { ContractService } from './contract/services/contract/contract.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseModule } from './external/database/database/database.module';
@Module({
  
  imports: [ConfigModule.forRoot({
      isGlobal: true
    }),AuthModule, UsersModule, ContractModule, DatabaseModule],
  controllers: [AppController, AuthController, UsersController, ContractController],
  providers: [AppService, AuthService, UsersService, ContractService],
})
export class AppModule {}
