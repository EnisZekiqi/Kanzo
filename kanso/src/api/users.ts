import { request } from "./apiClient";
import {loginSchema, registerResultSchema, registerSchema, sessionSchema, verifySchema} from "../schema/users"
import z from "zod";
import type { joinCompanySchema } from "@/schema/company";

export type RegisterUser = z.infer<typeof registerSchema>;
export type verifyUser = z.infer<typeof verifySchema>
export type loginUser = z.infer<typeof loginSchema>
export type Session = z.infer<typeof sessionSchema>
export type registerResult = z.infer<typeof registerResultSchema>
export const apiClient ={
    users:{
        createUser:async(payload:RegisterUser):Promise<registerResult>=>{
            const data = await request<registerResult>('api/auth/users',{
                method:'POST',
                body:JSON.stringify(payload)
            });
            return data
        },
        verifyUser:async(payload:verifyUser)=>{
            const data = await request<unknown>('api/auth/users/verify',{
                method:'PATCH',
                body:JSON.stringify(payload),
                credentials:"include"
            })
            return data
        },
        logInUser:async(payload:loginUser)=>{
            const data = await request<unknown>('api/auth/users/login',{
                method:'POST',
                body:JSON.stringify(payload),
                credentials:'include'
            })
            return data 
        },
        logOutUser:async()=>{
             const data = await request<unknown>('api/auth/users/logout',{
                method:'POST',
                credentials:'include'
            })
            return data 
        }
    },
    auth:{
        getSession:async():Promise<Session>=>{
            const data = await request<unknown>('api/auth/session',{
                method:'GET',
                credentials:'include'
            })
            return sessionSchema.parse(data)
        }
    }
}