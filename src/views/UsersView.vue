<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useUsers } from "../composables/useUsers";
import AppLoader from "../components/common/AppLoader.vue";
import ConfirmDialog from "../components/common/ConfirmDialog.vue";
import type { User, UserFormData } from "../types";
import UserFormModal from "../components/common/UserFormModal.vue";
import { useModal } from "../composables/useModal";
import UsersTable from "../components/UsersTable.vue";

const confirmOpen = ref(false);
const userToDelete = ref<User | null>(null);
const modal = useModal()


const { users, isLoading, fetchUsers, addUser, updateUser, deleteUser } =
  useUsers();

const headers = [
  { title: "Id", key: "id", sortable: true, minWidth: "200px" },
  { title: "Name", key: "name", sortable: true, minWidth: "180px" },
  { title: "Username", key: "username", sortable: false, minWidth: "140px" },
  { title: "Email", key: "email", sortable: false, minWidth: "120px" },
  { title: "Phone", key: "phone", sortable: false, minWidth: "160px" },
  {
    title: "Acciones",
    key: "actions",
    sortable: false,
    width: "90px",
    align: "end" as const,
  },
];

function handleSubmit(data: UserFormData) {
  const { mode, user } = modal.state.value

  if (mode === 'create') {
    addUser(data)
  } else {
    if (!user) return
    updateUser(user.id, data)
  }

  modal.close()
}

function confirmDelete(user: User) {
  userToDelete.value = user;
  confirmOpen.value = true;
}

async function handleDelete() {
  if (!userToDelete.value) return;
  deleteUser(userToDelete.value.id);
  confirmOpen.value = false;
  userToDelete.value = null;
}
onMounted(fetchUsers);
</script>
<template>
  <v-container class="px-15 py-15" max-width="1280px">
    <div class="view-header">
      <div>
        <h1 class="view-title">Usuarios</h1>
        <p class="view-subtitle">registros · JSONPlaceholder API</p>
      </div>
      <v-btn
        class="v-btn--minimal"
        size="default"
        color="primary"
        variant="flat"
        prepend-icon="mdi-plus"
        rounded="lg"
        @click="modal.openCreate()"
      >
        Nuevo usuario
      </v-btn>
    </div>

    <v-card variant="flat" border class="rounded-xl overflow-hidden">
      <div v-if="isLoading" class="loader-wrap">
        <AppLoader text="Cargando usuarios" />
      </div>

      <!-- TABLE (COMPONENTE SEPARADO) -->
      <UsersTable
        v-else
        :users="users"
        :headers="headers"
        @edit="modal.openEdit"
        @delete="confirmDelete"
      />
      
      <UserFormModal
        :state="modal.state.value"
        @close="modal.close()"
        @submit="handleSubmit"
      />

      <ConfirmDialog
        v-model="confirmOpen"
        title="Eliminar Usuario"
        :message="`¿Estas seguro de eliminar a ${userToDelete?.name}`"
        @confirm="handleDelete"
        @cancel="confirmOpen = false"
      />
    </v-card>
  </v-container>
</template>

<style scoped>
.view-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
  gap: 16px;
}
.view-title {
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.view-subtitle {
  font-size: 0.82rem;
  opacity: 0.5;
  margin-top: 4px;
}
</style>
