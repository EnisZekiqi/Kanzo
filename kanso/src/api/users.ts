import { request } from "./apiClient";
import {registerSchema, verifySchema} from "../schema/users"
import z from "zod";

export type RegisterUser = z.infer<typeof registerSchema>;
export type verifyUser = z.infer<typeof verifySchema>

export const apiClient ={
    users:{
        createUser:async(payload:RegisterUser)=>{
            const data = await request<unknown>('api/auth/users',{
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
        }
    },
    auth:{
        getSession:async()=>{
            const data = await request<unknown>('api/auth/session',{
                method:'GET',
                credentials:'include'
            })
            return data
        }
    }
}