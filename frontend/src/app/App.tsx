import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AppProviders } from "@/app/providers";
import { AppLayout } from "@/components/AppLayout";
import { LandingPage } from "@/routes/LandingPage";
import { SystemStatusPage } from "@/routes/SystemStatusPage";

export function AppRoutes() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/status" element={<SystemStatusPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppLayout>
  );
}

export function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;
