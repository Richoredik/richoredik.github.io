importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCsUXVS75BPrKnxSguiZoGs0NIhPGY9WOo",
  authDomain: "planning-with-ai-513dc.firebaseapp.com",
  databaseURL: "https://planning-with-ai-513dc-default-rtdb.firebaseio.com",
  projectId: "planning-with-ai-513dc",
  storageBucket: "planning-with-ai-513dc.firebasestorage.app",
  messagingSenderId: "498049262142",
  appId: "1:498049262142:web:47164b6538522edc16e76f"
});

const messaging = firebase.messaging();

// Только серверные push (background). Никаких локальных new Notification().
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Новое уведомление';
  const options = {
    body: payload.notification?.body || '',
    icon: '/favicon.ico',
    data: payload.data || {},
  };
  // Это отображение именно серверного push, пришедшего через FCM
  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.includes('richoredik.github.io') && 'focus' in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
