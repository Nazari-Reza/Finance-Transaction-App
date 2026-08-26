# Finance Transaction App

A React-based financial transaction application designed with an **Offline-First** approach. The application allows users to record and view transactions seamlessly in both online and offline modes.

This project was implemented as a solution to a Front-End challenge on Quera.

## ✨ Features

- Online and offline transaction management
- Fetching transactions from JSON Server
- Local persistence using **IndexedDB**
- Browser caching using **Service Workers**
- Automatic synchronization when the network connection is restored
- Duplicate transaction prevention based on `amount` and `description`
- Real-time UI updates after adding transactions
- Offline transactions are automatically sent to the server after reconnection
- Automatic cleanup of successfully synchronized IndexedDB data

## 🛠️ Technologies

- React
- JavaScript
- IndexedDB
- Service Worker
- Cache API
- JSON Server
- Browser Network APIs

## 📂 Main Implementation

The project implements the following core modules:

- `TransactionForm` — Handles transaction input and submission.
- `TransactionsList` — Manages transactions, online/offline behavior, duplicate detection, and synchronization.
- `api.js` — Handles communication with the JSON Server.
- `indexedDB.js` — Provides local transaction storage and deletion.
- `serviceWorkerRegistration.js` — Registers the Service Worker and updates browser cache.

## 🔄 Offline-First Flow

### Online

```text
User
  ↓
Transaction Form
  ↓
JSON Server
  ↓
React State
  ↓
Browser Cache
```

### Offline

```text
User
  ↓
Transaction Form
  ↓
IndexedDB
  ↓
React State
```

### Network Restored

```text
IndexedDB
   ↓
Check for duplicates
   ↓
JSON Server
   ↓
Update Cache
   ↓
Remove synced transactions from IndexedDB
```

## 🚀 Running the Project

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm start
```

Run JSON Server:

```bash
npm run db
```

## 🧪 Challenge

This project was developed for the Quera Front-End challenge:

**Online and Offline!**

[View the challenge on Quera](https://quera.org/problemset/254942)
