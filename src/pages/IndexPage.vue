<template>
  <q-page class="q-pa-md">
    <q-card flat bordered class="q-pa-md">
      <q-card-section class="row items-center justify-between">
        <div class="text-h6">Lista de Servicios y detalles</div>
        <q-select
          v-model="serviceSelected"
          label="Filtrar por categoría"
          hint="Seleccione un Servicio"
          :options="services"
          option-label="name"
          option-value="id"
          dense
        />
      </q-card-section>

      <q-card-section>
        <TaskList :service="serviceSelected" @toggle="onToggleTask" />
      </q-card-section>

      <q-separator />
      <q-item>
        <q-item-section avatar>
          <q-avatar icon="fas fa-money-bill-wave" color="primary" text-color="white" />
        </q-item-section>

        <q-item-section>
          <q-item-label class="text-bold"> Total General: </q-item-label>
        </q-item-section>
        <q-space />
        <q-item-section>
          <q-item-label class="flex justify-end align-center">
            <span class="text-bold q-pr-md">${{ servicesSum }}</span>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-separator />

      <q-card-section>
        <q-btn label="Marcar Todo" color="primary" @click="markAll" />
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import TaskList from 'src/components/TaskList.vue';
import type { ServiceDetail /* Service , Task */ } from 'src/components/models';
import { ref, watch, onMounted } from 'vue';

/* const listaServicios = ref<Service[]>([
  {
    id: 1,
    name: 'Landing Page',
    slug_name: 'landing_page',
  },
  {
    id: 2,
    name: 'Marketing Digital',
    slug_name: 'marketing',
  },
  {
    id: 3,
    name: 'Desarrollo Web',
    slug_name: 'web_dev',
  },
  {
    id: 4,
    name: 'Integración de APIs',
    slug_name: 'apis',
  },
  {
    id: 5,
    name: 'Ecosistema Web',
    slug_name: 'web_ecosystem',
  },
]); */

const services = ref<ServiceDetail[]>([
  {
    id: 1,
    name: 'Landing Page',
    slug_name: 'landing_page',
    description: 'Diseño y desarrollo de una página de aterrizaje atractiva y funcional.',
    tasks: [
      {
        id: 1,
        title: 'Enviar informe mensual',
        checked: false,
        price: 300,
      },
      {
        id: 2,
        title: 'Reunión con el cliente',
        checked: true,
        price: 300,
      },
    ],
    icon: 'work',
    general_price: 1200,
  },
  {
    id: 2,
    name: 'Marketing Digital',
    slug_name: 'marketing',
    description: 'Diseño y desarrollo de una página de aterrizaje atractiva y funcional.',
    tasks: [
      {
        id: 3,
        title: 'Comprar víveres',
        checked: false,
        price: 300,
      },
      {
        id: 4,
        title: 'Llamar al dentista',
        checked: false,
        price: 300,
      },
    ],
    icon: 'work',
    general_price: 900,
  },
  {
    id: 3,
    name: 'Desarrollo Web',
    slug_name: 'web_dev',
    description: 'Diseño y desarrollo de una página de aterrizaje atractiva y funcional.',
    tasks: [
      {
        id: 3,
        title: 'Comprar víveres',
        checked: false,
        price: 300,
      },
      {
        id: 4,
        title: 'Llamar al dentista',
        checked: false,
        price: 300,
      },
    ],
    icon: 'work',
    general_price: 900,
  },
  {
    id: 4,
    name: 'Integración de APIs',
    slug_name: 'apis',
    description: 'Diseño y desarrollo de una página de aterrizaje atractiva y funcional.',
    tasks: [
      {
        id: 3,
        title: 'Comprar víveres',
        checked: false,
        price: 300,
      },
      {
        id: 4,
        title: 'Llamar al dentista',
        checked: false,
        price: 300,
      },
    ],
    icon: 'work',
    general_price: 900,
  },
  {
    id: 5,
    name: 'Ecosistema Web',
    slug_name: 'web_ecosystem',
    description: 'Diseño y desarrollo de una página de aterrizaje atractiva y funcional.',
    tasks: [
      {
        id: 3,
        title: 'Comprar víveres5',
        checked: false,
        price: 300,
      },
      {
        id: 4,
        title: 'Llamar al dentista',
        checked: false,
        price: 300,
      },
    ],
    icon: 'work',
    general_price: 900,
  },
]);

const serviceSelected = ref<ServiceDetail>({} as ServiceDetail);
onMounted(() => {
  if (services.value.length > 0) {
    serviceSelected.value = services.value[0] as ServiceDetail;
  }
});

const servicesSum = ref<number>(0);

watch(
  () => serviceSelected.value,
  (val) => {
    let sum: number = val.general_price;
    if (val.tasks && val.tasks.length > 0) {
      val.tasks.forEach((task) => {
        if (task.checked) {
          sum += task.price;
        }
      });
    }
    servicesSum.value = sum;
  },
  { deep: true, immediate: true },
);

function onToggleTask(taskId: number) {
  const t = serviceSelected.value.tasks.find((t) => t.id === taskId);
  if (t) t.checked = !t.checked;
}

function markAll() {
  serviceSelected.value.tasks.forEach((t) => (t.checked = true));
}
</script>
