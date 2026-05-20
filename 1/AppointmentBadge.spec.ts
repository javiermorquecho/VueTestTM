import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { mount } from '@vue/test-utils';
import AppointmentBadge from './AppointmentBadge.vue';

describe('AppointmentBadge.vue', () => {
  // Test Case 1: Correct text rendering for a given status
  it('renders correct text for a given status', () => {
    const wrapper = mount(AppointmentBadge, {
      props: {
        status: 'scheduled'
      }
    });
    expect(wrapper.text()).toContain('Scheduled');

    const wrapper2 = mount(AppointmentBadge, {
      props: {
        status: 'in-progress'
      }
    });
    expect(wrapper2.text()).toContain('In Progress');

    const wrapper3 = mount(AppointmentBadge, {
      props: {
        status: 'completed',
        text: 'Finished'
      }
    });
    expect(wrapper3.text()).toContain('Finished');
  });

  // Test Case 2: The "Soon" suffix logic when the appointment is within the next 15 minutes
  describe('Soon suffix logic', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      // Set fixed reference time to 2026-04-08T14:30:00Z
      const date = new Date('2026-04-08T14:30:00Z');
      vi.setSystemTime(date);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('appends " - Soon" to display text when status is scheduled and appointment is within the next 15 minutes', () => {
      // 10 minutes in the future (within next 15m)
      const wrapper = mount(AppointmentBadge, {
        props: {
          status: 'scheduled',
          appointmentTime: '2026-04-08T14:40:00Z'
        }
      });
      expect(wrapper.text()).toContain('Scheduled - Soon');
      expect(wrapper.text()).toContain('2026-04-08T14:40:00Z');
    });

    it('does not append " - Soon" when appointment is more than 15 minutes away', () => {
      // 20 minutes in the future (outside 15m)
      const wrapper = mount(AppointmentBadge, {
        props: {
          status: 'scheduled',
          appointmentTime: '2026-04-08T14:50:00Z'
        }
      });
      expect(wrapper.text()).not.toContain('Soon');
      expect(wrapper.text()).toContain('Scheduled');
      expect(wrapper.text()).toContain('2026-04-08T14:50:00Z');
    });

    it('does not append " - Soon" when status is not scheduled', () => {
      // 10 minutes in the future (within 15m) but status is 'in-progress'
      const wrapper = mount(AppointmentBadge, {
        props: {
          status: 'in-progress',
          appointmentTime: '2026-04-08T14:40:00Z'
        }
      });
      expect(wrapper.text()).not.toContain('Soon');
      expect(wrapper.text()).toContain('In Progress');
    });

    it('does not append " - Soon" when appointment is in the past', () => {
      // 5 minutes in the past
      const wrapper = mount(AppointmentBadge, {
        props: {
          status: 'scheduled',
          appointmentTime: '2026-04-08T14:25:00Z'
        }
      });
      expect(wrapper.text()).not.toContain('Soon');
      expect(wrapper.text()).toContain('Scheduled');
    });
  });

  // Test Case 3: Clicking the badge emits the correct event with the status value
  it('emits the correct event with the status value when clicked', async () => {
    const wrapper = mount(AppointmentBadge, {
      props: {
        status: 'cancelled'
      }
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted()).toHaveProperty('click');
    expect(wrapper.emitted('click')?.[0]).toEqual(['cancelled']);
  });
});
