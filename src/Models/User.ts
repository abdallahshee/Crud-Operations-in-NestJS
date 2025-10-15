import { IDTO } from "./DTO"

export interface User{
    id:string
    name:string
    phone:string
}

// export interface UserCreateDTO extends IDTO{
//     name:string
//     phone:string
// }

// export interface UserUPdateDTO extends IDTO{
//     name?:string
//     phone?:string
// }


export interface UserCreateDTO extends IDTO, Omit<User, 'id'> {}
// → inherits name & phone from User, excludes id (since it's auto-generated)

export interface UserUpdateDTO extends IDTO, Partial<Omit<User, 'id'>> {}