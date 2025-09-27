import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')

/**
 * 在浏览器支持的情况下注册 Service Worker，以启用 PWA 功能。
 */
function registerServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register('/service-worker.js')
    })
  }
}

registerServiceWorker()
