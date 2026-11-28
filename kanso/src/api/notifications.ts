import { getActiveProjects } from "@/schema/tasks";
import { request } from "./apiClient";
import type { CreateTask, GetActiveProjects, GetActiveMemberProjects } from "./tasks";
import { notificationSchema } from "@/schema/notifications";
import  z from "zod";

export const notificationsSchema = z.array(notificationSchema)

export type Notifications = z.infer<typeof notificationsSchema>
export type Notification = z.infer<typeof notificationSchema>

export const apiClient ={
    notifications:{
         getNotifications: async (): Promise<Notifications> => {
            const data = await request<unknown>('api/notifications', {
                method: 'GET',
                credentials: 'include',
            })

            return notificationsSchema.parse(data)
            },
        markAsRead:async(id:string)=>{
            const data = await request<unknown>(`api/notifications/${id}/read`,{
             method:'PATCH',
             credentials:'include'
             })
             return data
        },
        markAllAsRead:async()=>{
           const data = await request<unknown>('api/notifications/read-all',{
             method:'PATCH',
             credentials:'include'
             })
             return data 
        },
    },
}