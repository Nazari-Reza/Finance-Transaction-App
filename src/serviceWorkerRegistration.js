export function register() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        // Register your service worker here
    });
  }
}

export function addItemToCache(item) {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistration().then((registration) => {
      if (registration.active) {        
        // Add new item to transactions list cache
        // You can use API_URL for name property
      }
    });
  }
}
