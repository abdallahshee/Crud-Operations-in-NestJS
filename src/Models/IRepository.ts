import { IDTO } from "./DTO"

export interface IRepository<T>{
    findAll:()=>Array<T>
    findOne:(id:string)=>T |undefined
    saveOne:(dto:IDTO)=>T |string
    deleteOne:(id:string)=>string
    updateOne:(id:string, dto:IDTO)=>T|string
}