import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { FamilyPage } from "@/pages/FamilyPage";
import { HomePage } from "@/pages/HomePage";
import { SeniorPage } from "@/pages/SeniorPage";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/senior" element={<SeniorPage />} />
        <Route path="/family" element={<FamilyPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
