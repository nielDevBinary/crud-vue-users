
<script setup lang="ts">
import type { User } from '../types';


defineProps<{
  users: User[];
  headers: any[];
}>();

const emit = defineEmits<{
  edit: [user: User];
  delete: [user: User];
}>();
</script>

<template>
  <v-data-table
    :headers="headers"
    :items="users"
    :items-per-page="10"
    hover
    class="users-table"
  >
    <template #item.actions="{ item }">
      <div class="d-flex align-center ga-1">
        <v-btn
          size="small"
          icon="mdi-pencil-outline"
          variant="text"
          color="primary"
          @click="emit('edit', item)"
        />

        <v-btn
          size="small"
          icon="mdi-delete-outline"
          variant="text"
          color="error"
          @click="emit('delete', item)"
        />
      </div>
    </template>
  </v-data-table>
</template>