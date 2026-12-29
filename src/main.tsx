import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./index.css";

import BudgetProvider from "./components/BudgetProvider";
import ErrorBoundary from "./components/ErrorBoundary";
import { applyTheme, loadPreferences } from "./lib/preferences";
import AppLayout from "./layouts/AppLayout";
import SiteLayout from "./layouts/SiteLayout";

// Each page downloads when it is first opened.
const About = lazy(() => import("./pages/About"));
const Cards = lazy(() => import("./pages/Cards"));
const Home = lazy(() => import("./pages/Home"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Overview = lazy(() => import("./pages/Overview"));
const Plan = lazy(() => import("./pages/Plan"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Settings = lazy(() => import("./pages/Settings"));
const SignUp = lazy(() => import("./pages/SignUp"));
const Spending = lazy(() => import("./pages/Spending"));
const Terms = lazy(() => import("./pages/Terms"));
const Trends = lazy(() => import("./pages/Trends"));

// Addresses from before the rename, so old links keep working.
const moved = {
  "/dashboard": "/overview",
  "/expensetable": "/spending",
  "/spending-breakdown": "/trends",
  "/ai-teacher": "/overview",
  "/coach": "/overview",
  "/servicesExpense": "/#spending",
  "/ServiceBudget": "/#trends",
  "/servicesAI": "/",
};

applyTheme(loadPreferences());

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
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
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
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
    </ErrorBoundary>
  </StrictMode>,
);
