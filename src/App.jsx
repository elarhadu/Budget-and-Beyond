import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "../Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DebtManager from "./pages/DebtManager.jsx";
import BudgetPlanner from "./pages/BudgetPlanner.jsx";
import SavingsGoal from "./pages/SavingsGoal.jsx";
import Investments from "./pages/Investments.jsx";

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/debt-manager" element={<DebtManager />} />
          <Route path="/budget-planner" element={<BudgetPlanner />} />
          <Route path="/savings-goals" element={<SavingsGoal />} />
          <Route path="/investments" element={<Investments />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
