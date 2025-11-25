import {Injectable} from "@nestjs/common";
import {Repository} from "typeorm";
import {ItemEntity} from "./entities/item.entity";
import {InjectRepository} from "@nestjs/typeorm";
import {ItemsQueryParams} from "./dto/items-query";

@Injectable()
export class ItemsService {
    constructor(@InjectRepository(ItemEntity) private readonly itemsRepository: Repository<ItemEntity>) {
    }


    async getAll(query: ItemsQueryParams) {
        const {limit, offset} = query;

        return this.itemsRepository.find({
            take: limit || 100,
            skip: offset * limit || 0,
            order: {name: "ASC"}
        });
    }
}