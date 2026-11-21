import { request } from "./apiClient";
import { companyMe, createCompanySchema, createProjectSchema, joinCompanySchema, projectSchema } from "@/schema/company";
import z from "zod";

export type RegisterCompany = z.infer<typeof companyMe>;
export type CreateCompany = z.infer<typeof createCompanySchema>
export type joinCompany = z.infer<typeof joinCompanySchema>
export const getProjectsSchema = z.array(projectSchema)
export type Project = z.infer<typeof projectSchema>
export type createProject = z.infer<typeof createProjectSchema>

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
        },
        getLink:async()=>{
            const data = await request<unknown>('api/admin/invitation-link',{
                method:"GET",
                credentials:'include'
            })
            return data
        },
        joinCompany:async(payload:joinCompany)=>{
            const data = await request<unknown>('api/company/me/join-company',{
                method:"POST",
                body:JSON.stringify(payload),
                credentials:'include'
            })
            return data
        },
        approveAccess: async (userId: string) => {
        const data = await request<unknown>(
            "api/admin/approve-invitation",
            {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: userId,
            }),
            credentials: "include",
            }
        );

        return data;
        },
        rejectAccess: async (userId: string) => {
        const data = await request<unknown>(
            "api/admin/reject-invitation",
            {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                id: userId,
            }),
            credentials: "include",
            }
        );

        return data;
        },
        getProjects:async():Promise<Project[]>=>{
            const data = await request<unknown>('api/admin/company/projects',{
                method:'GET',
                credentials:'include'
            })
            return getProjectsSchema.parse(data)
        },
        createProjects:async(payload:createProject)=>{
            const data = await request<unknown>('api/admin/company/projects/create',{
                method:'POST',
                body:JSON.stringify(payload),
                credentials:'include'
            })
            return data
        }

    },
    member:{
        joinProject:async(inviteCode:string)=>{
            const data = await request<unknown>('api/admin/company/projects/join-projects',{
                method:'POST',
                body: JSON.stringify({ inviteCode }),
                credentials:'include'
            })
            return data
        }
    }
}