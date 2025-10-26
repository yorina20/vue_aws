<template>
    <div>
      <h1>Dashboard</h1>
      <RouterLink :to="{ path: '/producto' }">Ir a productos</RouterLink>
      <RouterLink :to="{ path: '/producto/5' }">Ir al producto 5</RouterLink>
    </div>
  </template>
  
  <script setup lang="ts"></script>
  
  <style scoped>

  </style>
  