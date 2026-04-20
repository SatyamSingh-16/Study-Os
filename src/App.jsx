import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DashboardStats from "./components/DashboardStats";
import Subjects from "./components/Subjects";
import Tasks from "./components/Tasks";
import Revision from "./components/Revision";
import AI_Tool from "./components/AI_Tool";
import BackgroundEffects from "./components/BackgroundEffects";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-[#0B0914] text-gray-300 font-sans overflow-hidden">
        <Sidebar />

        <main className="flex-1 relative overflow-y-auto bg-[#0B0914]">
          <BackgroundEffects />

          <Routes>
            <Route path="/" element={<DashboardStats />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/revision" element={<Revision />} />
            <Route path="/aitools" element={<AI_Tool />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
