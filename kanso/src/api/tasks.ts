import { request } from "./apiClient";
import type z from "zod";
import type { createTaskSchema } from "@/schema/tasks";
import { getActiveProjects,getActiveMemberProjects } from "@/schema/tasks";

export type CreateTask = z.infer<typeof createTaskSchema>;
export type GetActiveProjects = z.infer<typeof getActiveProjects>
export type GetActiveMemberProjects = z.infer<typeof getActiveMemberProjects>
export const apiClient ={
    tasks:{
         createTask:async(payload:CreateTask)=>{
            const data = await request<unknown>('api/tasks/admin/create',{
                method:'POST',
                body:JSON.stringify(payload),
                credentials:'include'
            });
            return data
        },
        getProjects:async():Promise<GetActiveProjects>=>{
            const data = await request<{
            success: boolean
            statusCode: number
            message: string
            data: GetActiveProjects
            }>('api/tasks/admin/projects/active',{
             method:'GET',
             credentials:'include'
             })
             return getActiveProjects.parse(data.data)
        },
        getProjectsMember:async():Promise<GetActiveMemberProjects>=>{
           const data = await request<{
            success: boolean
            statusCode: number
            message: string
            data: GetActiveMemberProjects
           }>('api/tasks/member/projects/active',{
             method:'GET',
             credentials:'include'
             })
             return data.data as GetActiveMemberProjects
        },
        changeStatus:async(status:string,projectId:string,taskId:string)=>{
            const data = await request<unknown>('api/tasks/member/projects/change-status',{
             method:'PATCH',
             body:JSON.stringify({status,projectId,taskId}),
             credentials:'include'
             })
             return data
        }
    },
}
