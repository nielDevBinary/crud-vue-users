export interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
}

export interface ModalState {
  isOpen: boolean
  mode: 'create' | 'edit'
  user: User | null
}

export type UserFormData = Omit<User, 'id'>
