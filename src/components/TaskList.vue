<template>
  <div v-if="service != null && service != undefined">
    <q-expansion-item :key="service.name" :label="service.name" expand-separator default-opened>
      <template v-slot:header>
        <q-item-section avatar>
          <q-avatar :icon="service.icon" color="primary" text-color="white" />
        </q-item-section>
        <q-item-section>
          {{ service.name }}
        </q-item-section>
        <q-item-section side>
          <div class="row items-center text-bold">${{ service.general_price }}</div>
        </q-item-section>
      </template>
      <span
        class="q-px-md"
        v-html="service.description"
        style="display: block; text-align: justify"
      ></span>
      <TaskItem
        v-for="task in service.tasks"
        :key="task.id"
        :task="task"
        @toggle="$emit('toggle', task.id)"
      />
    </q-expansion-item>
  </div>
</template>

<script setup lang="ts">
import TaskItem from './TaskItem.vue';
import type { ServiceDetail } from 'src/components/models';

defineProps({
  service: {
    type: Object as () => ServiceDetail,
    required: true,
  },
});
</script>
