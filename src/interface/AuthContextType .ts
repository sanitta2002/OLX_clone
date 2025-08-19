
import type { AppUser } from "./User"

export interface AuthContextType {
    user:AppUser |null,
    login:(email:string,password:string)=>Promise<void>
    signup:(email:string,password:string,name:string)=>Promise<void>
    logout:()=>Promise<void>
}