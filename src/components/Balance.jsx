import React, { useContext } from 'react'
import { TransactionContext } from '../context/TransactionContext'

const Balance = () => {
    const { transactions } = useContext(TransactionContext)
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, curr) => acc + curr, 0).toFixed(2);

    return (
        <div className="balance-container">
            <h4>Current Balance</h4>
            <h1>${total}</h1>
        </div>
    )
}

export default Balance
