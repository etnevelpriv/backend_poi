import { IsInt, IsLatitude, IsLongitude, IsString } from "class-validator";

// export class CreatePoiDto {
//     @IsInt()
//     id: number
    
//     @IsString()
//     name:string

//     @IsLongitude()
//     longitude:number

//     @IsLatitude()
//     latitude: number

//     @IsInt()
//     typeId: number

//     @IsInt()
//     townId:number
// }


export class CreateTownDto {
    @IsString()
    name:string

    @IsInt()
    population:number

    @IsInt()
    area: number
}