import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [transactions, setTransactions] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('expense')

  const fetchData = async () => {
    const res = await fetch(`${API}/api/transactions`)
    const data = await res.json()
    setTransactions(data)
  }

  useEffect(() => { fetchData() }, [])

  const addTransaction = async (e) => {
    e.preventDefault()
    await fetch(`${API}/api/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, amount: Number(amount), type })
    })
    setTitle(''); setAmount('')
    fetchData()
  }

  const deleteTransaction = async (id) => {
    await fetch(`${API}/api/transactions/${id}`, { method: 'DELETE' })
    fetchData()
  }

  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const balance = income - expense

  return (
    <div style={{ maxWidth: 500, margin: '30px auto', fontFamily: 'sans-serif' }}>
      <h1>💰 SpendWise - MERN</h1>
      <h2>Balance: ₹{balance}</h2>
      <p>Income: ₹{income} | Expense: ₹{expense}</p>
      <form onSubmit={addTransaction} style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} required />
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button>Add</button>
      </form>
      {transactions.map(t => (
        <div key={t._id || t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 10, border: '1px solid #ddd', marginBottom: 5 }}>
          <span>{t.title} - ₹{t.amount} ({t.type})</span>
          <button onClick={() => deleteTransaction(t._id || t.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
export default App