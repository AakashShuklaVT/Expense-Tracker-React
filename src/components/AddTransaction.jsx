import React, { useContext, useState } from 'react'
import { TransactionContext } from '../context/TransactionContext'

const AddTransaction = () => {
  const [text, setText] = useState("")
  const [amount, setAmount] = useState(0)
  const { addTransaction } = useContext(TransactionContext)
  
  function handleAddTransaction(e) {
    e.preventDefault()
    if (text.trim() === '') return
    
    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount
    }
    
    addTransaction(newTransaction)
    setText('')
    setAmount(0)
  }

  return (
    <div className="card">
      <h3 className="section-title">Add New Transaction</h3>
      <form onSubmit={handleAddTransaction}>
        <div className="form-group">
          <label htmlFor="text">Description</label>
          <input 
            type="text" 
            id="text"
            className="form-input"
            placeholder="e.g., Monthly Rent" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input 
            type="number" 
            id="amount"
            className="form-input"
            placeholder="Positive for income, negative for expense" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            required
          />
        </div>
        <button className="btn-primary">Add Transaction</button>
      </form>
    </div>
  )
}

export default AddTransaction
