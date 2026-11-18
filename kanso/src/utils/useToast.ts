import { create } from "zustand";
type ToastKind = "success" | "error" | null;

type ToastState = {
  open: boolean;
  kind: ToastKind;
  message: string;
  showToast: (payload: { kind: Exclude<ToastKind, null>; message: string }) => void;
  hideToast: () => void;
};

export const useToast = create<ToastState>((set) => ({
  open: false,
  kind: null,
  message: "",

  showToast: ({ kind, message }) =>
    set({
      open: true,
      kind,
      message,
    }),

    hideToast : ()=>set({
        open:false,
        kind:null,
        message:'',
    })
}))