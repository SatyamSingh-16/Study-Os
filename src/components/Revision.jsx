import React, { useMemo, useState } from "react";
import { useStudy } from "../state/StudyProvider.jsx";

const STATUS_OPTIONS = ["Completed", "Ongoing", "Not Started"];

function formatDueAt(dueAt) {
  if (!dueAt) return "—";
  const d = new Date(dueAt);
  if (!Number.isFinite(d.getTime())) return "—";
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Revision() {
  const {
    revision,
    addRevisionItem,
    deleteRevisionItem,
    updateRevisionStatus,
  } = useStudy();

  const [taskToRevise, setTaskToRevise] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [status, setStatus] = useState("Not Started");

  const statusStyle = useMemo(() => {
    return {
      Completed: "text-green-400 bg-green-400/10 border-green-400/30",
      Ongoing: "text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/30",
      "Not Started": "text-gray-500 bg-gray-500/10 border-gray-500/30",
    };
  }, []);

  const add = () => {
    if (!taskToRevise.trim()) return;
    addRevisionItem({
      task: taskToRevise.trim(),
      dueAt,
      status,
    });
    setTaskToRevise("");
    setDueAt("");
    setStatus("Not Started");
  };

  return (
    <div className="p-10 relative z-10 max-w-6xl mx-auto">
      <header className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-6xl font-black text-white uppercase tracking-tighter italic">
            Revision
          </h2>
          <p className="text-gray-500 font-mono text-sm mt-2">
            {revision.length} revision items
          </p>
        </div>
      </header>

      <div className="bg-[#1A1728]/40 border border-[#1F1B2D] rounded-3xl p-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase mb-2 ml-2">
              Task to Revise
            </p>
            <input
              type="text"
              placeholder="e.g. Read DP chapter"
              className="w-full bg-[#0B0914] border border-[#2A253E] p-4 rounded-2xl text-white outline-none focus:border-[#8B7FF9]"
              value={taskToRevise}
              onChange={(e) => setTaskToRevise(e.target.value)}
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase mb-2 ml-2">
              Till What Time
            </p>
            <input
              type="datetime-local"
              className="w-full bg-[#0B0914] border border-[#2A253E] p-4 rounded-2xl text-white outline-none focus:border-[#8B7FF9] [color-scheme:dark]"
              value={dueAt}
              onChange={(e) => setDueAt(e.target.value)}
            />
          </div>

          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase mb-2 ml-2">
              Status
            </p>
            <select
              className="w-full bg-[#0B0914] border border-[#2A253E] p-4 rounded-2xl text-white outline-none focus:border-[#8B7FF9]"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s} className="bg-[#0B0914]">
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={add}
            className="flex-1 bg-[#8B7FF9] py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-purple-500/20"
          >
            + Add to Revision
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {revision.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No revision tasks yet. Add one above to start tracking.
          </p>
        ) : (
          revision.map((item) => (
            <div
              key={item.id}
              className="group flex items-center justify-between bg-[#13111C]/40 border border-[#1A1728] p-5 rounded-3xl transition-all"
            >
              <div className="flex items-center gap-6">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    item.status === "Completed"
                      ? "bg-green-400"
                      : item.status === "Ongoing"
                        ? "bg-[#00E5FF]"
                        : "bg-gray-500"
                  }`}
                />
                <div>
                  <h3
                    className={`font-bold text-xl tracking-tight ${
                      item.status === "Completed"
                        ? "text-gray-600 line-through"
                        : "text-gray-100"
                    }`}
                  >
                    {item.task}
                  </h3>
                  <p className="text-[10px] text-red-400/60 font-mono font-bold mt-2">
                    ⚠ Till: {formatDueAt(item.dueAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <select
                  className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${statusStyle[item.status]}`}
                  value={item.status}
                  onChange={(e) =>
                    updateRevisionStatus(item.id, e.target.value)
                  }
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s} className="bg-[#0B0914]">
                      {s}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => deleteRevisionItem(item.id)}
                  className="opacity-0 group-hover:opacity-100 p-3 text-red-500/50 hover:text-red-500 transition-all text-xl"
                  aria-label="Delete revision item"
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
