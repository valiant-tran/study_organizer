import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initAuth } from './lib/auth'
import './style.css'

// Resolve the current session before the router runs its first guard,
// so a logged-in user is never briefly bounced to /login on refresh.
initAuth().then(() => {
  createApp(App).use(router).mount('#app')
})
