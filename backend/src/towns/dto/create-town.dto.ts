import { IsInt, IsLatitude, IsLongitude, IsString } from "class-validator";

export class CreateTownDto {
    @IsInt()
    id: number
    
    @IsString()
    name:string

    @IsLongitude()
    longitude:number

    @IsLatitude()
    latitude: number

    @IsInt()
    typeId: number

    @IsInt()
    townId:number
}
