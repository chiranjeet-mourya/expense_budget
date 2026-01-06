import React from 'react'
import { ExpenseProvider } from '../context/ExpenseContext'
import DashboardLoyout from '../layouts/DashboardLoyout'
import Dashboard from '../components/Dashboard'

const Index = () => {
  return (
    <ExpenseProvider>
      <DashboardLoyout>
        <Dashboard/>
      </DashboardLoyout>
    </ExpenseProvider>
  )
}

export default Index