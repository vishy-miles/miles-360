import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppConfig } from './config/app.config';
import { getDataSourceOptions } from './db/data_source';
import { allModules } from './modules/all_modules';
import { configSchemaValidation } from './config.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      validationSchema: configSchemaValidation,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const appConfig = new AppConfig(configService);
        return getDataSourceOptions(appConfig);
      },
    }),
    ...allModules,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
