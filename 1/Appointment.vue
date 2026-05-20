<script setup lang="ts">
import { ref } from 'vue';
import AppointmentBadge from './AppointmentBadge.vue';
import type { AppointmentStatus } from './AppointmentBadge.vue';

// Define the structure of appointment
interface AppointmentItem {
  status: AppointmentStatus;
  time?: string;
  text?: string;
}

// Appointments data
const appointments: AppointmentItem[] = [
  { status: 'scheduled', time: '2026-04-08T14:30:00Z' },
  { status: 'scheduled', time: new Date(Date.now() + 10 * 60000).toISOString() }, // 10 minutes in the future (Soon)
  { status: 'in-progress', time: '2026-04-08T15:15:00Z' },
  { status: 'completed', time: '2026-04-08T19:20:00Z', text: 'Done' },
  { status: 'cancelled' }
];

// Click status
const lastClickedStatus = ref<string | null>(null);

// Click handler
const handleBadgeClick = (status: AppointmentStatus) => {
  lastClickedStatus.value = status;
  alert(`Clicked badge status: ${status}`);
};
</script>

<template>
  <div class="flex flex-col gap-4 p-4 bg-gray-900 rounded-xl max-w-lg">
    <!-- Heading defining the section with an appropriate aria-level -->
    <div 
      role="heading" 
      aria-level="2" 
      class="text-gray-400 text-xs font-bold uppercase tracking-wider select-none"
    >
      Appointments List
    </div>

    <div class="flex gap-2 flex-wrap">
      <!-- Loop through appointments add click -->
      <AppointmentBadge 
        v-for="(appt, index) in appointments"
        :key="index"
        :status="appt.status" 
        :appointmentTime="appt.time"
        :text="appt.text"
        @click="handleBadgeClick"
      />
    </div>

    <!-- Show clicked status -->
    <div 
      v-if="lastClickedStatus" 
      class="text-xs font-semibold text-gray-300 mt-2 border-t border-gray-800 pt-3 flex items-center justify-between"
    >
      <span>Last clicked status: <span class="text-blue-400 capitalize">{{ lastClickedStatus }}</span></span>
      <button 
        @click="lastClickedStatus = null" 
        class="text-gray-500 hover:text-gray-300 transition-colors"
      >
        Dismiss
      </button>
    </div>
  </div>
</template>
