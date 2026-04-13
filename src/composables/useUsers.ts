import { ref } from "vue";
import type { User } from "../types";
import { userService } from "../api/userService";

/**
 * Composable para gestionar usuarios en memoria (simulación de CRUD).
 *
 * Responsabilidades:
 * - Obtener usuarios desde un servicio externo
 * - Manejar estado reactivo (users, loading)
 * - Proveer operaciones CRUD locales
 *
 * NOTA:
 * No persiste datos en backend. Todo se maneja en memoria.
 */
export function useUsers() {
  const users = ref<User[]>([]);
  const isLoading = ref(false);

  const fetchUsers = async () => {
    isLoading.value = true;

    try {
      users.value = await userService.getUsers();
    } finally {
      isLoading.value = false;
    }
  };

  const addUser = (user: Omit<User, "id">) => {
    const newUser = { ...user, id: users.value[0].id + 1 };
    users.value.unshift(newUser as User);
  };

  const updateUser = (id: number, updatedData: Partial<User>) => {
    const index = users.value.findIndex((u) => u.id === id);
    if (index !== -1)
      users.value[index] = { ...users.value[index], ...updatedData };
  };

  const deleteUser = (id: number) => {
    users.value = users.value.filter((u) => u.id !== id);
  };

  return {
    users,
    isLoading,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser,
  };
}
