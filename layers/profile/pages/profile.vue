<script setup lang="ts">
import { z } from 'zod';

const { t } = useI18n();
const user = useCurrentUser();

const schema = z.object({
  name: z.string().min(2, t('message.errors.form.min_name')),
  email: z.string().email(t('message.errors.form.invalid_email')),
  phone: z.string().optional(),
  bio: z.string().optional(),
});

const state = ref({
  name: 'Asael Tun Franco',
  email: user.value?.email || '',
  phone: '+52 999 123 4567',
  bio: 'Asesor inmobiliario especializado en ventas de propiedades residenciales y comerciales.',
});

const isEditing = ref(false);

const onSubmitProfile = async () => {
  try {
    // Aquí se implementaría la lógica para actualizar el perfil
    console.log('Actualizando perfil:', state.value);
    isEditing.value = false;
  }
  catch (error) {
    console.log('Error al actualizar perfil:', error);
  }
};
</script>

<template>
  <section class="flex flex-col gap-6">
    <!-- Header Card -->
    <UCard class="overflow-hidden">
      <div class="relative bg-gradient-to-r from-primary-500 to-primary-600 h-32 -m-6 mb-0">
        <div class="absolute inset-0 bg-black/20" />
      </div>
      <div class="relative pt-6">
        <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div class="relative">
            <UAvatar
              :alt="state.name"
              size="3xl"
              class="ring-4 ring-white dark:ring-gray-900"
            />
            <UButton
              icon="i-lucide-camera"
              size="xs"
              color="neutral"
              variant="solid"
              class="absolute -bottom-1 -right-1 rounded-full"
            />
          </div>
          <div class="flex-1">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
              {{ state.name }}
            </h1>
            <p class="text-gray-600 dark:text-gray-400">
              {{ state.email }}
            </p>
            <p class="text-sm text-gray-500 dark:text-gray-500 mt-1">
              Asesor inmobiliario
            </p>
          </div>
          <UButton
            :icon="isEditing ? 'i-lucide-x' : 'i-lucide-edit'"
            :label="isEditing ? 'Cancelar' : 'Editar perfil'"
            :variant="isEditing ? 'outline' : 'solid'"
            @click="isEditing = !isEditing"
          />
        </div>
      </div>
    </UCard>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Profile Information -->
      <div class="lg:col-span-2">
        <UCard>
          <template #header>
            <h2 class="text-lg font-semibold">
              Información del perfil
            </h2>
          </template>

          <UForm
            v-if="isEditing"
            class="space-y-4"
            :schema="schema"
            :state="state"
            @submit="onSubmitProfile"
          >
            <UFormField
              v-validate-input
              name="name"
              label="Nombre completo"
              :ui="{ label: 'group-focus-within:text-primary group-[.invalid]:text-red-500' }"
            >
              <UInput
                v-model="state.name"
                placeholder="Ingresa tu nombre completo"
                size="lg"
                class="w-full"
              />
            </UFormField>

            <UFormField
              v-validate-input
              name="email"
              label="Correo electrónico"
              :ui="{ label: 'group-focus-within:text-primary group-[.invalid]:text-red-500' }"
            >
              <UInput
                v-model="state.email"
                placeholder="correo@ejemplo.com"
                size="lg"
                type="email"
                class="w-full"
              />
            </UFormField>

            <UFormField
              name="phone"
              label="Teléfono"
              :ui="{ label: 'group-focus-within:text-primary group-[.invalid]:text-red-500' }"
            >
              <UInput
                v-model="state.phone"
                placeholder="+52 999 123 4567"
                size="lg"
                type="tel"
                class="w-full"
              />
            </UFormField>

            <UFormField
              name="bio"
              label="Biografía"
              :ui="{ label: 'group-focus-within:text-primary group-[.invalid]:text-red-500' }"
            >
              <UTextarea
                v-model="state.bio"
                placeholder="Cuéntanos sobre ti..."
                class="w-full"
                :rows="4"
              />
            </UFormField>

            <div class="flex gap-2 pt-4">
              <UButton
                type="submit"
                block
              >
                Guardar cambios
              </UButton>
              <UButton
                type="button"
                variant="outline"
                @click="isEditing = false"
              >
                Cancelar
              </UButton>
            </div>
          </UForm>

          <div
            v-else
            class="space-y-4"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Nombre completo
                </label>
                <p class="text-gray-900 dark:text-white">
                  {{ state.name }}
                </p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Correo electrónico
                </label>
                <p class="text-gray-900 dark:text-white">
                  {{ state.email }}
                </p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Teléfono
                </label>
                <p class="text-gray-900 dark:text-white">
                  {{ state.phone }}
                </p>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Biografía
              </label>
              <p class="text-gray-900 dark:text-white">
                {{ state.bio }}
              </p>
            </div>
          </div>
        </UCard>
      </div>

      <!-- Statistics & Actions -->
      <div class="space-y-6">
        <!-- Statistics Card -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">
              Estadísticas
            </h3>
          </template>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-users"
                  class="text-blue-500"
                />
                <span class="text-sm text-gray-600 dark:text-gray-400">Leads</span>
              </div>
              <span class="font-semibold text-gray-900 dark:text-white">156</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-handshake"
                  class="text-green-500"
                />
                <span class="text-sm text-gray-600 dark:text-gray-400">Ventas</span>
              </div>
              <span class="font-semibold text-gray-900 dark:text-white">23</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <UIcon
                  name="i-lucide-star"
                  class="text-yellow-500"
                />
                <span class="text-sm text-gray-600 dark:text-gray-400">Rating</span>
              </div>
              <span class="font-semibold text-gray-900 dark:text-white">4.8</span>
            </div>
          </div>
        </UCard>

        <!-- Quick Actions -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">
              Acciones rápidas
            </h3>
          </template>
          <div class="space-y-3">
            <UButton
              icon="i-lucide-key"
              label="Cambiar contraseña"
              variant="outline"
              block
            />
            <UButton
              icon="i-lucide-bell"
              label="Configurar notificaciones"
              variant="outline"
              block
            />
            <UButton
              icon="i-lucide-shield"
              label="Configuración de privacidad"
              variant="outline"
              block
            />
          </div>
        </UCard>

        <!-- Activity Card -->
        <UCard>
          <template #header>
            <h3 class="text-lg font-semibold">
              Actividad reciente
            </h3>
          </template>
          <div class="space-y-3">
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
              <div class="flex-1">
                <p class="text-sm text-gray-900 dark:text-white">
                  Nuevo lead asignado
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  Hace 2 horas
                </p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
              <div class="flex-1">
                <p class="text-sm text-gray-900 dark:text-white">
                  Venta completada
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  Hace 1 día
                </p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
              <div class="flex-1">
                <p class="text-sm text-gray-900 dark:text-white">
                  Perfil actualizado
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  Hace 3 días
                </p>
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </section>
</template>
