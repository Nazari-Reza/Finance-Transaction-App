const API_URL = "http://localhost:5000/transactions";

export async function getServerTransactions() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch");
    }

    return await response.json();
  } catch (error) {
    throw new Error("Failed to fetch");
  }
}

export async function sendTransactionToServer(transaction) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transaction),
    });

    if (!response.ok) {
      throw new Error("Failed to save");
    }

    return await response.json();
  } catch (error) {
    throw new Error("Failed to save");
  }
}
