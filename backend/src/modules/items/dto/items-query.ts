import { Transform } from 'class-transformer';
import { IsOptional, IsInt, Min } from 'class-validator';

export class ItemsQueryParams {
    @IsOptional()
    @Transform(({ value }) => parseInt(value, 10))
    @IsInt()
    @Min(0)
    limit = 1000;

    @IsOptional()
    @Transform(({ value }) => parseInt(value, 10))
    @IsInt()
    @Min(0)
    offset = 0;
}
