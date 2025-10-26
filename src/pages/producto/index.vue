<template>
  <div>
    <h1>Productos</h1>
    <RouterLink :to="{ name: '/' }">Ir al dashboard</RouterLink>
    <ul>
      <li v-for="prod in productos" :key="prod.id">
        {{ prod.id }} - {{ prod.nombre }} - {{ prod.precio }} S/. ({{ prod.estado }})
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { supabase } from "@/lib/supabaseClient";
import { ref } from "vue";

const productos = ref();

(async () => {
  const { data, error } = await supabase.from("producto").select();
  if (error) console.error(error);
  productos.value = data;
})();
</script>

<style scoped>
</style>
