import { getActiveProjects } from "@/schema/tasks";
import { request } from "./apiClient";
import type z from "zod";
import { teamSchema  } from "@/schema/teams";

export type TeamSchema = z.infer<typeof teamSchema>

export const apiClient ={
    team:{
         getTeam:async():Promise<TeamSchema>=>{
            const data = await request<unknown>('api/team/company',{
                method:'GET',
                credentials:'include'
            });
             return teamSchema.parse(data)
        },
        changeRole:async(memberId:string,status:string)=>{
            const data = await request<unknown>('api/team/company/role',{
                method:'PATCH',
                 body:JSON.stringify({memberId,status}),
                credentials:'include'
            });
            return data
        }
      
    },
}