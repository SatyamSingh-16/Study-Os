import React, { memo } from "react";
import { useStudy } from "../state/StudyProvider.jsx";

const DashboardStats = memo(() => {
  const { counts } = useStudy();
  const completionPct = counts.tasksTotal
    ? Math.round((counts.tasksCompleted / counts.tasksTotal) * 100)
    : 0;

  const revisionCompletionPct = counts.revisionTotal
    ? Math.round((counts.revisionCompleted / counts.revisionTotal) * 100)
    : 0;

  return (
    <div className="p-4 relative z-10 max-w-7xl mx-auto">
      <header className="mb-4">
        <h2 className="text-4xl font-black text-white tracking-widest uppercase mb-1">
          Dashboard
        </h2>
        <p className="text-gray-500 text-xs font-mono">
          // Your study command center
        </p>
      </header>

      <div className="border-l-3 border-[#8B7FF9] pl-3 py-1 mb-4">
        <p className="text-gray-400 italic">
          "The secret of getting ahead is getting started." —{" "}
          <span className="font-bold text-gray-300">Mark Twain</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <StatCard
          value={counts.tasksTotal}
          label="Total Tasks"
          color="text-[#8B7FF9]"
        />
        <StatCard
          value={counts.tasksCompleted}
          label="Completed"
          color="text-[#00E5FF]"
        />
        <StatCard
          value={counts.tasksPending}
          label="Pending"
          color="text-[#FFAB40]"
        />
      </div>

      <div className="w-full border border-[#1F1B2D] rounded-2xl bg-[#1A1728]/40 backdrop-blur-md shadow-2xl p-4 mb-4">
        <h4 className="uppercase text-[11px] tracking-[0.2em] text-gray-500 font-bold mb-1">
          Overall Completion
        </h4>
        <div className="text-4xl font-black text-[#8B7FF9] italic mb-2">
          {completionPct}%
        </div>

        <div className="w-full bg-[#13111C] h-2 rounded-full overflow-hidden mb-3">
          <div
            className="bg-[#8B7FF9] h-full shadow-[0_0_15px_rgba(139,127,249,0.5)]"
            style={{ width: `${completionPct}%` }}
          ></div>
        </div>

        <div className="flex gap-4 text-[10px] uppercase tracking-wider font-bold">
          <span className="text-green-400">{counts.tasksCompleted} Done</span>
          <span className="text-[#FFAB40]">{counts.tasksPending} Pending</span>
        </div>
      </div>

      <div className="w-full border border-[#1F1B2D] rounded-2xl bg-[#1A1728]/40 backdrop-blur-md shadow-2xl p-4">
        <h4 className="uppercase text-[11px] tracking-[0.2em] text-gray-500 font-bold mb-1">
          Revision Completion
        </h4>

        <div className="text-4xl font-black text-[#8B7FF9] italic mb-2">
          {revisionCompletionPct}%
        </div>

        <div className="w-full bg-[#13111C] h-2 rounded-full overflow-hidden mb-3">
          <div
            className="bg-[#8B7FF9] h-full shadow-[0_0_15px_rgba(139,127,249,0.5)]"
            style={{ width: `${revisionCompletionPct}%` }}
          ></div>
        </div>

        <div className="flex gap-4 text-[10px] uppercase tracking-wider font-bold">
          <span className="text-green-400">{counts.revisionCompleted} Done</span>
          <span className="text-[#FFAB40]">{counts.revisionPending} Pending</span>
          <span className="text-gray-500">
            Total {counts.revisionTotal}
          </span>
        </div>
      </div>
    </div>
  );
});

const StatCard = ({ value, label, color }) => (
  <div className="p-4 bg-[#13111C] border border-[#1F1B2D] rounded-2xl">
    <h3 className={`text-2xl font-black ${color}`}>{value}</h3>
    <p className="text-[9px] uppercase tracking-widest text-gray-500 mt-0.5">
      {label}
    </p>
  </div>
);

export default DashboardStats;
