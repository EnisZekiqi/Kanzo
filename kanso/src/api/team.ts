import { request } from "./apiClient";
import type z from "zod";
import { adminDashboardSchema, memberDashboardSchema, teamSchema, wholeSchema  } from "@/schema/teams";

export type TeamSchema = z.infer<typeof teamSchema>
export type wholeSchema = z.infer<typeof wholeSchema>
export type MemberDashboard =z.infer<typeof memberDashboardSchema>
export type AdminDashboard =z.infer<typeof adminDashboardSchema>
interface Team {
    page:number,
    limit:number,
    search:string
}
export const apiClient ={
    team:{
         getTeam:async({page,limit,search}:Team):Promise<wholeSchema>=>{
           const params = new URLSearchParams({
            page:String(page),
            limit:String(limit),
            search
           })
            const data = await request<{
               success: boolean
            statusCode: number
               message: string
            data: wholeSchema 
            }>(`api/team/company?${params.toString()}`,{
                method:'GET',
                credentials:'include'
            });
             return wholeSchema.parse(data.data)
        },
        changeRole:async(memberId:string,status:string)=>{
            const data = await request<unknown>('api/team/company/role',{
                method:'PATCH',
                 body:JSON.stringify({memberId,status}),
                credentials:'include'
            });
            return data
        },
        getMemberDashboard:async():Promise<MemberDashboard>=>{
          const data = await request<{
            success: boolean
            statusCode: number
            message: string
            data: MemberDashboard
          }>('api/team/company/dashboard/member',{
                method:'GET',
                credentials:'include'
            });
            return memberDashboardSchema.parse(data.data)
        },
        getAdminDashboard:async():Promise<AdminDashboard>=>{
          const data = await request<{
            success: boolean
            statusCode: number
            message: string
            data: AdminDashboard
          }>('api/team/company/dashboard/admin',{
                method:'GET',
                credentials:'include'
            });  
            return adminDashboardSchema.parse(data.data)
        }
      
    },
}
