import { createApp } from 'vue';
import Dsc from './dsc.vue';
export function Mount() {
    const elements = document.querySelectorAll('[data-component="daily-schedule"]');
    elements.forEach(el => {
        const app = createApp(Dsc, {
            userName: el.dataset.userName,
            date: el.dataset.date,
            url: el.dataset.url,
        });
        app.mount(el);
    });
}
