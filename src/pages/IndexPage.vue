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
    description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudimentario. Ya sea que necesites una Aplicación o Plataforma creada desde cero o Agregar nuevas funciones a una ya existente, nuestro equipo se encarga de diseñar y desarrollar soluciones robustas, escalables y seguras.
    <br />
    Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administración (servicios, creación de contenido para terceros), Plataformas en línea (tiendas virtuales, reservas de citas, paneles de clientes), o Soluciones especializadas con funciones como seguridad avanzada, reportes automatizados, auditorías, contabilidad y mucho más. Nuestro enfoque es ofrecerte una herramienta digital que se adapte exactamente a tu negocio y crezca contigo.`,
    tasks: [
      {
        id: 1,
        title: 'Autenticación de Usuarios (Login/Registro)',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 2,
        title: 'Gestión básica de Usuarios y Roles',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 3,
        title: 'Registro y auditoría de actividad (Logs para Auditoria)',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 4,
        title: 'Seguridad básica (Encriptación, Validaciones)',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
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
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 4,
        title: 'Llamar al dentista',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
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
        id: 1,
        title: 'Autenticación de Usuarios (Login/Registro)',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 2,
        title: 'Gestión básica de Usuarios y Roles',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 3,
        title: 'Registro y auditoría de actividad (Logs para Auditoria)',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 4,
        title: 'Seguridad básica (Encriptación, Validaciones)',
        checked: true,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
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
        id: 7,
        title: 'Diseño de Endpoints generales (CRUD)',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 8,
        title: 'Documentación inicial y publicación de la misma (Docusaurus)',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 8,
        title: 'Módulo de Seguridad (tokens, validaciones)',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 8,
        title: 'Logs/Auditoria de peticiones y errores',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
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
        id: 9,
        title: 'Análisis de ecosistema actual',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 10,
        title: 'Diseño de arquitectura integral',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
      },
      {
        id: 10,
        title:
          'Integración con Landing Page de captación de clientes, chats de servicio al cliente, etc.',
        checked: false,
        price: 300,
        description: `Transformamos tus ideas en Aplicaciones Web totalmente personalizadas en los requerimientos de tus ideas a crear o para digitalizar tu Emprendimiento tradicional y rudime
        <br />
        Podemos ayudarte con aplicaciones para Gestión interna (inventarios, ventas, recursos humanos, logística), Sistemas de Administra`,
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
