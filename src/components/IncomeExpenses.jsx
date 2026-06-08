import React, { useContext } from 'react'
import { TransactionContext } from '../context/TransactionContext'

const IncomeExpenses = () => {
    const { transactions } = useContext(TransactionContext)
    const amounts = transactions.map((transaction) => transaction.amount)
    
    const income = amounts
        .filter((amount) => amount > 0)
        .reduce((acc, curr) => acc + curr, 0)
        .toFixed(2)
        
    const expense = (
        amounts.filter((amount) => amount < 0).reduce((acc, curr) => acc + curr, 0) * -1
    ).toFixed(2)

    return (
        <div className="inc-exp-container">
            <div className="inc-exp-card">
                <h4>Total Income</h4>
                <p className="money plus">+${income}</p>
            </div>
            <div className="inc-exp-card">
                <h4>Total Expenses</h4>
                <p className="money minus">-${expense}</p>
            </div>
        </div>
    )
}

export default IncomeExpenses
