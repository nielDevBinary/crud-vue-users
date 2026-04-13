<template>
  <v-text-field
    v-model="value"
    :label="label"
    :error-messages="errorMessage"
    :prepend-inner-icon="icon"
    :type="type"
    variant="outlined"
    density="comfortable"
    color="primary"
    class="base-input"
    @blur="handleBlur"
  />
</template>

<script setup lang="ts">
import { useField } from 'vee-validate'

const props = defineProps<{
  name: string
  label: string
  icon?: string
  type?: string
}>()

const { value, errorMessage, handleBlur } = useField<string>(props.name)
</script>
