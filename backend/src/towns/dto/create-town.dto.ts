import { isInt, IsInt, IsLatitude, IsLongitude, IsNumber, IsPositive, IsString, Min, MinLength } from "class-validator";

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
    @MinLength(2)
    name: string

    @IsInt()
    @IsPositive()
    population: number

    @IsNumber()
    @IsPositive()
    area: number
}