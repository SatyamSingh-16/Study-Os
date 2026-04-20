import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useStudy } from "../state/StudyProvider.jsx";

const Sidebar = () => {
  const location = useLocation();
  const { tasks } = useStudy();
  const tasksCount = tasks.length;

  const navItems = [
    { name: "Dashboard", path: "/", icon: "❖" },
    { name: "Subjects", path: "/subjects", icon: "⊞" },
    { name: "Tasks", path: "/tasks", icon: "✓", badge: tasksCount || 0 },
    { name: "Revision", path: "/revision", icon: "↺" },
    { name: "AI Tools", path: "/aitools", icon: "✦" },
  ];

  return (
    <aside className="w-64 border-r border-[#1A1728] p-6 flex flex-col gap-8 bg-[#0B0914] z-20">
      <div>
        <h1 className="text-4xl font-black text-[#8B7FF9] tracking-tighter">
          StudyOS
        </h1>
        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">
          AI Study Companion
        </p>
      </div>

      <nav className="flex flex-col gap-2">
        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4">
          Navigation
        </p>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-between p-4 rounded-2xl transition-all group ${
                isActive
                  ? "bg-[#1A1728] text-[#8B7FF9] shadow-lg shadow-purple-500/5"
                  : "text-gray-500 hover:bg-[#13111C] hover:text-gray-300"
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`text-xl ${isActive ? "text-[#8B7FF9]" : "text-gray-600 group-hover:text-gray-400"}`}
                >
                  {item.icon}
                </span>
                <span className="font-bold text-sm tracking-tight">
                  {item.name}
                </span>
              </div>

              {item.badge > 0 && (
                <span className="bg-[#EF4444] text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
