export function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("TransactionsDB", 2);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains("transactions")) {
        db.createObjectStore("transactions", {
          keyPath: "id",
        });
      }
    };

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onerror = () => {
      reject("Error opening DB");
    };
  });
}

export async function saveDBTransaction(transaction) {
  try {
    const db = await openDatabase();

    return new Promise((resolve) => {
      const tx = db.transaction("transactions", "readwrite");

      const store = tx.objectStore("transactions");
      const request = store.put(transaction);

      request.onsuccess = () => {
        resolve(true);
      };

      request.onerror = () => {
        resolve("Failed to save");
      };
    });
  } catch (error) {
    return "Failed to save";
  }
}

export async function getDBTransactions() {
  try {
    const db = await openDatabase();

    return new Promise((resolve) => {
      const tx = db.transaction("transactions", "readonly");

      const store = tx.objectStore("transactions");
      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        resolve("Failed to fetch");
      };
    });
  } catch (error) {
    return "Failed to fetch";
  }
}

export async function deleteDBTransaction(id) {
  try {
    const db = await openDatabase();

    return new Promise((resolve) => {
      const tx = db.transaction("transactions", "readwrite");

      const store = tx.objectStore("transactions");
      const request = store.delete(id);

      request.onsuccess = () => {
        resolve(true);
      };

      request.onerror = () => {
        resolve("Failed to delete");
      };
    });
  } catch (error) {
    return "Failed to delete";
  }
}
