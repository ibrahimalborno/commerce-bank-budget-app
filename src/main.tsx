import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./index.css";

import BudgetProvider from "./components/BudgetProvider";
import { applyTheme, loadPreferences } from "./lib/preferences";
import AppLayout from "./layouts/AppLayout";
import SiteLayout from "./layouts/SiteLayout";
import About from "./pages/About";
import Cards from "./pages/Cards";
import Coach from "./pages/Coach";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import Overview from "./pages/Overview";
import Plan from "./pages/Plan";
import Settings from "./pages/Settings";
import SignUp from "./pages/SignUp";
import Spending from "./pages/Spending";
import Trends from "./pages/Trends";

// Addresses from before the rename, so old links keep working.
const moved = {
  "/dashboard": "/overview",
  "/expensetable": "/spending",
  "/spending-breakdown": "/trends",
  "/ai-teacher": "/coach",
  "/servicesExpense": "/#spending",
  "/ServiceBudget": "/#trends",
  "/servicesAI": "/#coach",
};

applyTheme(loadPreferences());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route
            path="/"
            element={
              <BudgetProvider demo>
                <Home />
              </BudgetProvider>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route
          element={
            <BudgetProvider>
              <AppLayout />
            </BudgetProvider>
          }
        >
          <Route path="/overview" element={<Overview />} />
          <Route path="/spending" element={<Spending />} />
          <Route path="/cards" element={<Cards />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/coach" element={<Coach />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        {Object.entries(moved).map(([from, to]) => (
          <Route
            key={from}
            path={from}
            element={<Navigate to={to} replace />}
          />
        ))}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
