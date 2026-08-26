const API_URL = "http://localhost:5000/transactions";

export function register() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js");
    });
  }
}

export function addItemToCache(item) {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistration().then((registration) => {
      if (registration && registration.active) {
        registration.active.postMessage({
          action: "addItem",
          item,
          name: API_URL,
        });
      }
    });
  }
}
