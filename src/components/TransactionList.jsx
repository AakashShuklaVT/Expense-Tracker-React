import React, { useContext, useState } from 'react'
import { TransactionContext } from '../context/TransactionContext'

const TransactionList = () => {
  const [filter, setFilter] = useState("all")
  const [query, setQuery] = useState("")

  const { transactions, deleteTransaction } = useContext(TransactionContext)

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'income' && transaction.amount > 0) ||
      (filter === 'expense' && transaction.amount < 0);

    // Check Search Text
    const matchesSearch = transaction.text.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesSearch;
  })

  function handleTransactionFilter(category) {
    setFilter(category)
  }

  return (
    <div className="history-container">
      <div className="history-header">
        <h3 className="section-title" style={{ marginBottom: 0 }}>Transaction History</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{transactions.length} total</span>
      </div>

      <div className="search-filter">
        <input type="text" placeholder="Search transactions..." className="search-input" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="filter-select" value={filter} onChange={(e) => {
          handleTransactionFilter(e.target.value)
        }}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>
      </div>

      <ul className="transactions-list">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <li key={transaction.id} className={`transaction-item ${transaction.amount < 0 ? 'minus' : 'plus'}`}>
              <div className="transaction-info">
                {transaction.text}
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span className="transaction-amount">
                  {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
                </span>

                <button
                  className='delete-btn'
                  onClick={() => deleteTransaction(transaction.id)}
                  aria-label="Delete transaction"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </li>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
            <p>No transactions yet</p>
          </div>
        )}
      </ul>
    </div>
  )
}

export default TransactionList
