<script setup lang="ts">
import UsersView from './views/UsersView.vue';

</script>

<template>
  <v-app>
    <v-app-bar elevation="0" border="b" height="56">
      <template #prepend>
        <div class="d-flex align-center ga-2 pl-4">
          <v-icon color="primary" size="22">mdi-account-group-outline</v-icon>
          <span class="app-brand">userbase</span>
        </div>
      </template>
    </v-app-bar>

    <v-main>
      <UsersView />
    </v-main>

  </v-app>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* { box-sizing: border-box; }

html, body {
  font-family: 'Inter', sans-serif !important;
  -webkit-font-smoothing: antialiased;
}

/* En tu archivo de estilos principal */
h1, h2, h3, p {
  margin: 0;
}


</style>
