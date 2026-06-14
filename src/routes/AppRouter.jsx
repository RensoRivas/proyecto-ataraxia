import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/inventory/Dashboard";
import Projects from "../pages/projects/Projects";
import Logistics from "../pages/logistics/Logistics";
import Reports from "../pages/reports/Reports";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/inventory" element={<Dashboard />} />

        <Route path="/projects" element={<Projects />} />
        <Route path="/logistics" element={<Logistics />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </BrowserRouter>
  );
}
