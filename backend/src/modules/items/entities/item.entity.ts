import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity("items")
export class ItemEntity {
    @PrimaryGeneratedColumn({  type: 'int'})
    id: number;
    @Column()
    name: string;
    @Column({name: "created_at", type: "timestamp"})
    createdAt: Date;
}