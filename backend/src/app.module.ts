import { Module } from '@nestjs/common';
import {ItemsModule} from "./modules/items/items.module";
import TypeOrmConfigService from "./config/orm.config";
import {TypeOrmModule} from "@nestjs/typeorm";

@Module({
  imports: [ItemsModule, TypeOrmModule.forRootAsync({
    useClass: TypeOrmConfigService,
  })],
  controllers: [],
  providers: [],
})
export class AppModule {}
