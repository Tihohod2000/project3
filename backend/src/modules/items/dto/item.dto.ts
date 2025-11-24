import {ItemEntity} from "../entities/item.entity";
import {Exclude, Expose} from "class-transformer";

@Exclude()
export class ItemDto {
    @Expose()
    id: number;
    @Expose()
    name: string;
}