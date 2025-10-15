<template>
  <q-item clickable v-ripple>
    <q-item-section avatar>
      <q-checkbox
        :model-value="localChecked"
        @update:model-value="onToggle"
        checked-icon="task_alt"
        unchecked-icon="highlight_off"
      />
    </q-item-section>

    <q-item-section>
      <q-item-label :class="{ 'text-strike': !localChecked, 'text-bold': localChecked }">
        {{ task.title }}
        <q-btn
          size="md"
          round
          unelevated
          dense
          icon="fas fa-info-circle"
          color="white"
          text-color="black"
          :class="{ 'q-ml-sm': !localChecked }"
        >
          <q-tooltip anchor="center right" self="center left" :offset="[10, 10]">
            <span v-html="task.description" style="display: block; text-align: justify"></span>
          </q-tooltip>
        </q-btn>
      </q-item-label>
    </q-item-section>
    <q-space />
    <q-item-section>
      <q-item-label
        class="flex justify-end align-center"
        :class="{ 'text-strike': !localChecked, 'text-bold': localChecked }"
      >
        Precio: ${{ task.price }}
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['toggle']);
const localChecked = ref(props.task.checked);

watch(
  () => props.task.checked,
  (val) => {
    localChecked.value = val;
  },
);

function onToggle() {
  emit('toggle');
}
</script>

<style scoped>
.text-strike {
  text-decoration: line-through;
}
</style>
