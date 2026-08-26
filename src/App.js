import TransactionsList from "./components/TransactionsList";
import logo from "./assets/images/logo.svg";

function App() {
  return (
    <>
      <div className="header">
        <img src={logo} alt="logo" />
        <h2>Quera Finance List</h2>
      </div>
      <TransactionsList />
    </>
  );
}

export default App;
