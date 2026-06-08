import React from 'react'
import Header from './components/Header'
import Balance from './components/Balance'
import IncomeExpenses from './components/IncomeExpenses'
import TransactionList from './components/TransactionList'
import AddTransaction from './components/AddTransaction'
import { TransactionProvider } from './context/TransactionContext'
import './index.css'
import './App.css'

function App() {
  return (
    <TransactionProvider>
      <div className="app-wrapper">
        <Header />
        
        <main className="main-content">
          <section className="left-panel">
            <div className="card">
              <Balance />
              <IncomeExpenses />
            </div>
            <AddTransaction />
          </section>

          <section className="right-panel">
            <div className="card history-container">
              <TransactionList />
            </div>
          </section>
        </main>
      </div>
    </TransactionProvider>
  )
}

export default App
