import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import UnemploymentPage from './pages/UnemploymentPage';
import UtinPage from './pages/UtinPage';
import FinancePage from './pages/FinancePage';
import FraudPage from './pages/FraudPage';
import PaymentPage from './pages/PaymentPage';
import LiteracyPage from './pages/LiteracyPage';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/unemployment" element={<UnemploymentPage />} />
        <Route path="/utin" element={<UtinPage />} />
        <Route path="/finance" element={<FinancePage />} />
        <Route path="/fraud" element={<FraudPage />} />
        <Route path="/payments" element={<PaymentPage />} />
        <Route path="/literacy" element={<LiteracyPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
