export async function registerSW(): Promise<void> {
  if (!('serviceWorker' in navigator)) {
    console.log('SW not supported');
    return;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
    console.log('✅ SW registered:', registration.scope);

    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          console.log('🔄 New version available');
          // El componente UpdateBanner lo detecta via SW events
        }
      });
    });

    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'CACHE_UPDATED') {
        console.log('📦 Cache updated:', event.data.payload);
      }
    });
  } catch (err) {
    console.error('❌ SW registration failed:', err);
  }
}