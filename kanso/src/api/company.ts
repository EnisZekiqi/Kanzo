import { request } from "./apiClient";
import { companyMe, createCompanySchema } from "@/schema/company";
import z from "zod";

export type RegisterCompany = z.infer<typeof companyMe>;
export type CreateCompany = z.infer<typeof createCompanySchema>

export const apiClient ={
    companyMe:{
        getDetails:async():Promise<RegisterCompany>=>{
            const data = await request<unknown>('api/company/me/company-onboarding',{
                method:'GET',
                credentials:'include'
            })
            const result = companyMe.parse(data)
            
            return result
        },
        createCompany:async(payload:CreateCompany)=>{
            const data = await request<unknown>('api/company/me/company-onboarding',{
                method:'POST',
                 body:JSON.stringify(payload),
                credentials:'include'
            })
            return data
        }
    }
}