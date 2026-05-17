import { useState } from "react";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = () => {
    if (!text || !amount) return;

    const newTx = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([newTx, ...transactions]);
    setText("");
    setAmount("");
  };

  const deleteTx = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const balance = transactions.reduce((acc, t) => acc + t.amount, 0);

  return (
    <div style={styles.container}>
      <h2>💰 Finance Tracker</h2>

      <h3>Balance: {balance}</h3>

      <input
        style={styles.input}
        placeholder="Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Amount (+ income / - expense)"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button style={styles.button} onClick={addTransaction}>
        Add
      </button>

      <h3>History</h3>

      {transactions.map((t) => (
        <div
          key={t.id}
          style={{
            ...styles.item,
            color: t.amount > 0 ? "green" : "red",
          }}
        >
          <span>
            {t.text} : {t.amount}
          </span>
          <button onClick={() => deleteTx(t.id)}>X</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 420,
    margin: "40px auto",
    fontFamily: "Arial",
    textAlign: "center",
    background: "#f4f6f8",
    padding: 20,
    borderRadius: 12,
  },
  input: {
    display: "block",
    width: "100%",
    padding: 10,
    margin: "8px 0",
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
  },
  button: {
    padding: 12,
    width: "100%",
    background: "#111",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 10,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: 10,
    marginTop: 8,
    borderRadius: 8,
    background: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
};