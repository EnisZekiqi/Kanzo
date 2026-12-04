import { API } from "@/api";
import { notificationSchema } from "@/schema/notifications";
import { useToast } from "@/utils/useToast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check, CheckCheck, Ellipsis } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import type { Notifications } from "@/api/notifications";
import { io, type Socket } from "socket.io-client";

const SOCKET_URL = (
    import.meta.env.PUBLIC_SOCKET_URL ||
    import.meta.env.PUBLIC_API_URL ||
    "http://localhost:5555"
).replace(/\/+$/, "");

type NotificationSocketPayload = unknown;

export function useNotificationsSocket(onNotification?: () => void) {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    useEffect(() => {
    const socket: Socket = io(SOCKET_URL, {
        withCredentials: true,
    });

    const handleNotification = (payload: NotificationSocketPayload) => {
        const parsed = notificationSchema.safeParse(payload);

        if (!parsed.success) {
            console.error(
                "Invalid notification received over Socket.IO",
                parsed.error
            );
            return;
        }

        queryClient.setQueryData<Notifications>(
            ["notifications"],
            (current = []) => [
                parsed.data,
                ...current.filter(
                    (item) => item.id !== parsed.data.id
                ),
            ]
        );

        showToast({
            kind: "success",
            message: parsed.data.title,
        });

        onNotification?.();
    };

    socket.on("notification:new", handleNotification);

    socket.on("connect", () => {
        console.log("Socket connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
        console.error(
            "Notification socket connection failed",
            error
        );
    });

    return () => {
        socket.off("notification:new", handleNotification);
        socket.disconnect();
    };
}, [onNotification, queryClient, showToast]);
}

type Model = {
    role: string;
    showFull: boolean;
    closeNotification?: () => void;
};

const NotificationsModal = ({ role, showFull, closeNotification }: Model) => {

    const {showToast}=useToast()
    const queryClient = useQueryClient();
    const markAsRead = useMutation({
        mutationFn: (id: string) => API.notification.markAsRead(id),
        onSuccess: () =>{ 
            queryClient.invalidateQueries({ queryKey: ['notifications'] })
             showToast({
                    kind:'success',
                    message:'Notification was marked as read'
                })
            }
    });
    const markAllAsRead = useMutation({
        mutationFn: () => API.notification.markAllAsRead(),
        onSuccess: () =>{ 
            queryClient.invalidateQueries({ queryKey: ['notifications'] })
             showToast({
                    kind:'success',
                    message:'All notification were marked as read'
                })
            }
    });

    const {data:notifications,isLoading,error}=useQuery({
        queryKey:['notifications'],
        queryFn:()=>API.notification.getNotifications(),
        staleTime:60_000
    })

    const direct: Record<string, { url: string }> = {
        PROJECT:{url:'/projects'},
        TASK:{url:'/projects-tasks'},
        MEMBERSHIP:{url:role === 'OWNER' ? '/invitation-link' : '/team'}
    }

    if (isLoading) {
        return 'Loading...'
    }
    if (error) {
        return 'Error...'
    }
    return (
        
    <>
    <motion.div
    initial={{opacity:0}}
    animate={{opacity:1}}
    exit={{opacity:0}}
    transition={{duration:0.2}}
    onClick={closeNotification} className="fixed z-100 inset-0 bg-background/50 backdrop-blur-lg w-full"></motion.div>
    <motion.section
            key="notifications-modal"
            data-lenis-prevent
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1],delay:0.1 }}
            className={`absolute  ${showFull ? '-right-68':'-right-3 md:-right-25'} z-105 transition-all duration-300 -bottom-80 md:bottom-20 z-50 flex max-h-96 w-80 flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-2xl shadow-black/10`}
        >
            <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
                <h2 className="text-sm font-semibold text-copy">Notifications</h2>
                <div className="flex items-center gap-1">
                    {notifications && notifications.length > 0 && (
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                        {notifications.length}
                    </span>
                )}
                <button onClick={() => markAllAsRead.mutate()} disabled={markAllAsRead.isPending} className="text-copy cursor-pointer"><CheckCheck size={16} /></button>
                </div>
            </div>

            <div className="scrollbar-thumb-primary scrollbar-track-background flex flex-col gap-2 overflow-y-auto p-2">
                {notifications?.slice(0, 3).filter((item)=>item.readAt === null).map((item) => {
                    const redirect = item.entityType ? direct[item.entityType] : undefined
                    return(
                        <div
                        className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent bg-foreground/60 p-3 transition-colors hover:border-border hover:bg-foreground"
                        key={item.id}
                    >
                        <div className="">
                        <div className="min-w-0 space-y-1">
                            <h3 className="text-sm font-semibold leading-tight text-copy">
                                {item.title}
                            </h3>
                            <p className="text-xs leading-relaxed text-copy-lighter">
                                {item.message}
                            </p>
                        </div>
                        </div>
                        <div className="flex items-center gap-1">
                        <button onClick={() => markAsRead.mutate(item.id)} disabled={markAsRead.isPending} className="text-xs cursor-pointer p-1 hover-underline text-copy font-light underline text-end"><Check size={16}/></button>
                        <Link to={redirect?.url ?? '/dashboard'} className="text-xs cursor-pointer text-copy"><Ellipsis  size={16}/></Link>
                        </div>
                    </div>
                    )
                })}

                {notifications?.length === 0 && (
                    <div className="px-4 py-8 text-center">
                        <p className="text-sm font-medium text-copy">You're all caught up</p>
                        <p className="mt-1 text-xs text-copy-lighter">No new notifications right now.</p>
                    </div>
                )}
            </div>
        </motion.section>
    </>
       
    );
}
 
export default NotificationsModal;
