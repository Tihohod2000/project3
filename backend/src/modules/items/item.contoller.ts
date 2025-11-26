import {Controller, Get, Query} from "@nestjs/common";
import {ItemsService} from "./items.service";
import {ItemDto} from "./dto/item.dto";
import {ItemsQueryParams} from "./dto/items-query";
import {plainToInstance} from "class-transformer";

@Controller("items")
export class ItemContoller {
    constructor(private readonly itemService: ItemsService) {

    }

    @Get()
    async get(@Query() query: ItemsQueryParams): Promise<ItemDto[]>{
        console.log("Запрос в бд")

        const  result = await this.itemService.getAll(query);


        return plainToInstance(ItemDto, result);
    }

}