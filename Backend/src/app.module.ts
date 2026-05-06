import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { SessionsModule } from './sessions/sessions.module';
import { AnalysisModule } from './analysis/analysis.module';
import { PaywallModule } from './paywall/paywall.module';
import { AuthModule } from './auth/auth.module';
import { User } from './users/entities/user.entity';
import { Session } from './sessions/entities/session.entity';
import { AnalysisResult } from './analysis/entities/analysis-result.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        entities: [User, Session, AnalysisResult],
        synchronize: true, // Auto-sync in dev; use migrations in prod
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    SessionsModule,
    AnalysisModule,
    PaywallModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
