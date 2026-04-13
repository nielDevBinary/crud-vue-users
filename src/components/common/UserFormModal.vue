<script setup lang="ts">
import { computed } from "vue";
import { Form } from "vee-validate";
import * as yup from "yup";
import type { ModalState, UserFormData } from "../../types";
import BaseInput from "../forms/BaseInput.vue";

// props
const props = defineProps<{
  state: ModalState;
}>();

// emits
const emit = defineEmits<{
  close: [];
  submit: [data: UserFormData];
}>();

// schema (reglas)
const schema = yup.object({
  name: yup
    .string()
    .required("El nombre es requerido")
    .min(3, "Mínimo 3 caracteres"),
  username: yup
    .string()
    .required("El usuario es requerido")
    .min(3, "Mínimo 3 caracteres"),
  email: yup.string().required("El email es requerido").email("Email inválido"),
  phone: yup.string().required("El teléfono es requerido"),
});

// valores iniciales
const initialValues = computed(() => {
  const u = props.state.user;
  console.log(u);
  return u ?? {};
});

// cerrar dialog
function onClose(value: boolean) {
  if (!value) emit("close");
}

// submit tipado
const onSubmit = (values: any) => {
  emit("submit", values);
};

</script>

<template>
  <v-dialog
    :model-value="state.isOpen"
    @update:model-value="onClose"
    max-width="460"
  >
    <v-card rounded="lg" elevation="0">
      <v-card-title class="pa-6 pb-4">
        <div class="d-flex align-center justify-space-between">
          <div class="d-flex align-center ga-2">
            <v-icon
              :color="state.mode === 'create' ? 'primary' : 'warning'"
              size="22"
            >
              {{
                state.mode === "create"
                  ? "mdi-account-plus-outline"
                  : "mdi-account-edit-outline"
              }}
            </v-icon>
            <span class="text-h6 font-weight-medium">
              {{ state.mode === "create" ? "Nuevo Usuario" : "Editar Usuario" }}
            </span>
          </div>
          <v-btn
            icon="mdi-close"
            size="small"
            variant="text"
            @click="emit('close')"
          />
        </div>
      </v-card-title>

      <v-card-text>
        <Form
          :validation-schema="schema"
          :initial-values="initialValues"
          @submit="onSubmit"
        >
          <BaseInput name="name" label="Nombre" />
          <BaseInput name="username" label="Usuario" />
          <BaseInput name="email" label="Email" />
          <BaseInput name="phone" label="Teléfono" />

          <div class="d-flex justify-end ga-2 mt-2">
            <v-btn class="v-btn--minimal" variant="text" @click="emit('close')"
              >Cancelar</v-btn
            >
            <v-btn
              class="v-btn--minimal"
              type="submit"
              :color="state.mode === 'create' ? 'primary' : 'warning'"
              variant="flat"
              rounded="lg"
              prepend-icon="mdi-check"
            >
              {{ state.mode === "create" ? "Crear" : "Guardar" }}
            </v-btn>
          </div>
        </Form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>
