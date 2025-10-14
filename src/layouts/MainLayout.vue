<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-avatar square size="40px">
          <q-img src="logofesle.png" />
        </q-avatar>
        <q-toolbar-title>Servicios Desarrollo Web</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
// no logic here yet
</script>
