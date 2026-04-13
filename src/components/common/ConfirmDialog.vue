<script setup lang="ts">
const model = defineModel<boolean>()

defineProps<{
  title: string
  message: string
  loading?: boolean
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()
</script>

<template>
  <v-dialog v-model="model" max-width="380" persistent>
    <v-card rounded="lg" elevation="0" border>
      <v-card-text class="pa-6">
        <div class="d-flex align-center ga-3 mb-3">
          <v-icon color="error" size="28">mdi-alert-circle-outline</v-icon>
          <span class="text-h6 font-weight-medium">{{ title }}</span>
        </div>
        <p class="text-body-2 text-medium-emphasis">{{ message }}</p>
      </v-card-text>
      <v-card-actions class="pa-4 pt-0">
        <v-spacer />
        <v-btn variant="text" @click="emit('cancel')">Cancelar</v-btn>
        <v-btn
          color="error"
          variant="flat"
          :loading="loading"
          rounded="lg"
          @click="emit('confirm')"
        >
          Eliminar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>


