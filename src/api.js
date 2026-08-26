const API_URL = "http://localhost:5000/transactions";

export async function getServerTransactions() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error();
    }

    return await response.json();
  } catch (error) {
    return "Failed to fetch";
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
      throw new Error();
    }

    return await response.json();
  } catch (error) {
    return "Failed to save";
  }
}
