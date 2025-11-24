import { Module } from '@nestjs/common';
import {ItemsService} from "./items.service";
import {TypeOrmModule} from "@nestjs/typeorm";
import {ItemEntity} from "./entities/item.entity";
import {ItemContoller} from "./item.contoller";

@Module({
    imports: [TypeOrmModule.forFeature([ItemEntity])],
    controllers: [ItemContoller],
    providers: [ItemsService],
})
export class ItemsModule {}
