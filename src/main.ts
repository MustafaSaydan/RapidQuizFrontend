import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { warmUp } from './api/client'
import App from './App.vue'
import router from './router'
import './styles/main.css'

createApp(App).use(createPinia()).use(router).mount('#app')

// Sunucuya ulaşan ilk istek, oyunu başlatan istek olmasın: ana sayfanın
// GET'leri CDN'den döndüğü için soğuk bir kap ilk kez tam da "Başla"ya
// basıldığında uyanıyordu. Bu çağrı uyanmayı okuma süresine kaydırır.
warmUp()
