import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";

import AppLayout from "./layouts/AppLayout";
import SiteLayout from "./layouts/SiteLayout";
import About from "./pages/About";
import AITeacher from "./pages/AITeacher";
import DashboardHome from "./pages/DashboardHome";
import ExpenseTablePage from "./pages/ExpenseTablePage";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import ServiceAI from "./pages/ServiceAI";
import ServiceBudget from "./pages/ServiceBudget";
import ServicesExpense from "./pages/ServicesExpense";
import SettingsPage from "./pages/Settings";
import SignUp from "./pages/SignUp";
import SpendingBreakdown from "./pages/SpendingBreakdown";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/about" element={<About />} />
          <Route path="/servicesAI" element={<ServiceAI />} />
          <Route path="/servicesExpense" element={<ServicesExpense />} />
          <Route path="/ServiceBudget" element={<ServiceBudget />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/expensetable" element={<ExpenseTablePage />} />
          <Route path="/spending-breakdown" element={<SpendingBreakdown />} />
          <Route path="/ai-teacher" element={<AITeacher />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
