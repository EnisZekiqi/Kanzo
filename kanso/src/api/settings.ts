import type z from "zod";
import { request } from "./apiClient";
import type { RegisterUser, verifyUser, loginUser } from "./users";
import type { editUserSchema } from "@/schema/users";
import type { editCompanySchema } from "@/schema/company";

export type EditUser = z.infer<typeof editUserSchema>;
export type EditCompany =z.infer<typeof editCompanySchema>

export const apiClient ={
    user:{
         editUser:async(payload:EditUser)=>{
            const data = await request<unknown>('api/settings/user/edit',{
                method:'PATCH',
                body:JSON.stringify(payload),
                credentials:'include'
            });
            return data
        }
    },
    admin:{
            editCompany:async(payload:EditCompany)=>{
                const data= await request<unknown>('api/settings/admin/edit',{
                 method:'PATCH',
                body:JSON.stringify(payload),
                credentials:'include'
                })
                 return data
            }
        }
}