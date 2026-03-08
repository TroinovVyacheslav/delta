import { createApp } from 'vue';
import HighchartsVue from 'highcharts-vue';
import './styles/reset.css';
import './styles/style.css';
import App from './App.vue';

createApp(App).use(HighchartsVue).mount('#app');
