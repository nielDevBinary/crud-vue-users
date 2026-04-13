import { ref } from 'vue'
import type { ModalState, User } from '../types'

/**
 * Composable para manejar el estado de un modal (crear / editar usuario)
 *
 * Responsabilidades:
 * - Controlar apertura y cierre del modal
 * - Definir el modo del modal (create | edit)
 * - Gestionar el usuario seleccionado para edición
 */
export function useModal() {
  const state = ref<ModalState>({
    isOpen: false,
    mode: 'create',
    user: null
  })

  function openCreate() {
    state.value = { isOpen: true, mode: 'create', user: null }
  }

  function openEdit(user: User) {
    state.value = { isOpen: true, mode: 'edit', user }
  }

  function close() {
    state.value.isOpen = false
  }

  
  return { state, openCreate, openEdit, close }
}
