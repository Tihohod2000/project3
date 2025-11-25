import {Column, Entity, Index, PrimaryGeneratedColumn} from "typeorm";

@Entity("items")
export class ItemEntity {
    @PrimaryGeneratedColumn({  type: 'int'})
    id: number;

    @Index("idx_items_name")
    @Column()
    name: string;

    @Column({name: "created_at", type: "timestamp"})
    createdAt: Date;
}