import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import { vAnimate } from './directives/vAnimate'

const app = createApp(App)

app.use(router)
app.directive('animate', vAnimate)

app.mount('#app')
