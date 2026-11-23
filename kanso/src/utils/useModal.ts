import { create } from "zustand";
import type { Project } from '@/api/company'

type Member = Project['members'][number]
type Modal =
  | { type: 'create' }
  | { type: 'edit'; project: Project }
  | { type: 'delete'; project: Project }
  | { type: 'description'; description: string }
  | { type: 'members'; members: Member[] }

type ModalStore = {
  modal: Modal | null
  openModal: (modal: Modal) => void
  closeModal: () => void
}

export const useModal = create<ModalStore>((set) => ({
  modal: null,

  openModal: (modal) => set({ modal }),

  closeModal: () => set({ modal: null }),
}))
