<script setup lang="ts">
import { computed } from 'vue';

//Define types
export type AppointmentStatus = 'scheduled' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';

export interface AppointmentProps {
  status: AppointmentStatus;
  appointmentTime?: string;
  text?: string;
  compact?: boolean;
}

//Default values
const props = withDefaults(defineProps<AppointmentProps>(), {
  compact: false,
  appointmentTime: '',
  text: ''
});

//Map statuses to UX
const badgeConfig = computed(() => {
  const configs: Record<AppointmentStatus, { text: string; class: string }> = {
    'scheduled': { 
        text: 'Scheduled', 
        class: 'bg-blue-100 text-blue-800 border-blue-200' 
    },
    'checked-in': { 
        text: 'Checked in', 
        class: 'bg-green-100 text-green-800 border-green-200' 
    },
    'in-progress': {
        text: 'In Progress', 
        class: 'bg-red-100 text-red-800 border-red-200' 
    },
    'completed': { 
        text: 'Completed', 
        class: 'bg-yellow-100 text-yellow-800 border-yellow-200' 
    },
    'cancelled': { 
        text: 'Cancelled', 
        class: 'bg-orange-100 text-orange-800 border-orange-200' 
    },
    'no-show': { 
        text: 'No Show', 
        class: 'bg-violet-100 text-violet-800 border-violet-200' 
    },
  };

  const config = configs[props.status] || configs['scheduled'];

  let displayText = props.text || config.text;
  if (isSoon.value) {
    displayText = `${displayText} - Soon`;
  }

  return {
    displayText,
    cssClass: config.class
  };
});

// Check if status is scheduled and appointmentTime is within the next 15 minutes from now
const isSoon = computed(() => {
  if (props.status !== 'scheduled' || !props.appointmentTime) return false;
  
  const date = new Date(props.appointmentTime);
  if (isNaN(date.getTime())) return false;
  
  const now = new Date().getTime();
  const diffMinutes = (date.getTime() - now) / 60000;
  // Within the next 15 minutes (future start)
  return diffMinutes >= 0 && diffMinutes <= 15;
});

// Check time if exist
const getTime = computed(() => {
  if (!props.appointmentTime) return '';
  return props.appointmentTime;
});

//Define the click event
const emit = defineEmits<{
  (e: 'click', status: AppointmentStatus): void;
}>();

const handleClick = () => {
  emit('click', props.status);
};

</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold border shadow-sm transition-colors duration-200 cursor-pointer hover:opacity-85 active:scale-95 select-none"
    :class="badgeConfig.cssClass"
    @click="handleClick"
  >
    <span>{{ badgeConfig.displayText }}</span>
    
    <span 
      v-if="appointmentTime" 
      class="opacity-75 border-l border-current pl-1.5 ml-0.5"
    >
      {{ getTime }}
    </span>
  </span>
</template>
