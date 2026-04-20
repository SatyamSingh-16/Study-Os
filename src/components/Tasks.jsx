import React, { useMemo, useState } from "react";
import { useStudy } from "../state/StudyProvider.jsx";

const Tasks = () => {
  const {
    tasks,
    revision,
    addTask: addTaskToStore,
    deleteTask,
    toggleTaskCompletion,
  } = useStudy();

  const [activeFilter, setActiveFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const [taskName, setTaskName] = useState("");
  const [taskSubject, setTaskSubject] = useState("");
  const [taskDate, setTaskDate] = useState(""); // State for Due Date

  const filters = ["All", "Pending", "Completed", "Overdue", "Revision"];

  const revisionTaskNameSet = useMemo(() => {
    return new Set(revision.map((r) => (r.task || "").toLowerCase().trim()));
  }, [revision]);

  const isOverdue = (task) => {
    if (!task || task.status === "Completed") return false;
    if (!task.due || task.due === "No Date") return false;
    const taskDate = new Date(`${task.due}T00:00:00`);
    const today = new Date(new Date().toDateString());
    return Number.isFinite(taskDate.getTime()) && taskDate < today;
  };

  const addNewTask = () => {
    if (!taskName) return;
    addTaskToStore({
      name: taskName,
      subject: taskSubject,
      due: taskDate || "No Date",
    });
    setTaskName("");
    setTaskSubject("");
    setTaskDate("");
    setShowModal(false);
  };

  const filteredTasks = tasks.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return t.status === "Pending";
    if (activeFilter === "Completed") return t.status === "Completed";
    if (activeFilter === "Overdue") return isOverdue(t);
    if (activeFilter === "Revision")
      return revisionTaskNameSet.has((t.name || "").toLowerCase().trim());
    return true;
  });

  return (
    <div className="p-10 relative z-10 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-6xl font-black text-white uppercase tracking-tighter italic">
            Add Your Tasks
          </h2>
          <p className="text-gray-500 font-mono text-sm mt-2">
            // {tasks.length} TOTAL LOGS FOUND
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#8B7FF9] text-white px-8 py-3 rounded-2xl font-black hover:scale-105 transition-all shadow-lg text-sm uppercase"
        >
          + New Task
        </button>
      </header>

      <div className="flex flex-col gap-6 mb-10">
        <div className="flex gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                activeFilter === f
                  ? "bg-[#8B7FF9] border-[#8B7FF9] text-white"
                  : "border-[#1A1728] text-gray-500 hover:text-gray-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={`group flex items-center justify-between bg-[#13111C]/40 border p-5 rounded-3xl transition-all ${task.status === "Completed" ? "border-[#1A1728] opacity-40" : "border-[#1A1728] hover:border-[#8B7FF9]/30"}`}
          >
            <div className="flex items-center gap-6">
              <div
                onClick={() => toggleTaskCompletion(task.id)}
                className={`w-8 h-8 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-all ${task.status === "Completed" ? "bg-green-500 border-green-500" : "border-[#2A253E] group-hover:border-[#8B7FF9]/50"}`}
              >
                {task.status === "Completed" && (
                  <span className="text-white text-xs font-bold">✓</span>
                )}
              </div>
              <div>
                <h3
                  className={`font-bold text-xl tracking-tight ${task.status === "Completed" ? "text-gray-600 line-through" : "text-gray-100"}`}
                >
                  {task.name}
                </h3>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-[10px] font-black text-[#8B7FF9] uppercase tracking-widest bg-[#8B7FF9]/10 px-2 py-0.5 rounded">
                    {task.subject}
                  </span>
                  <span className="text-[10px] text-red-400/60 font-mono font-bold">
                    ⚠ DUE: {task.due}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => deleteTask(task.id)}
              className="opacity-0 group-hover:opacity-100 p-3 text-red-500/50 hover:text-red-500 transition-all text-xl"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-[#1A1728] border border-[#2A253E] p-10 rounded-[40px] w-full max-w-lg shadow-2xl">
            <h3 className="text-3xl font-black text-white uppercase mb-8 tracking-tighter">
              New Task
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Task Description"
                className="w-full bg-[#0B0914] border border-[#2A253E] p-5 rounded-2xl text-white outline-none focus:border-[#8B7FF9]"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Subject Tag"
                className="w-full bg-[#0B0914] border border-[#2A253E] p-5 rounded-2xl text-white outline-none focus:border-[#8B7FF9]"
                value={taskSubject}
                onChange={(e) => setTaskSubject(e.target.value)}
              />
              {/* Due Date Input Added Here */}
              <div className="relative">
                <p className="text-[10px] font-bold text-gray-500 uppercase mb-2 ml-2">
                  Set Due Date
                </p>
                <input
                  type="date"
                  className="w-full bg-[#0B0914] border border-[#2A253E] p-5 rounded-2xl text-white outline-none focus:border-[#8B7FF9] [color-scheme:dark]"
                  value={taskDate}
                  onChange={(e) => setTaskDate(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-6 mt-8">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 text-gray-500 font-bold text-sm uppercase tracking-widest"
              >
                Discard
              </button>
              <button
                onClick={addNewTask}
                className="flex-1 bg-[#8B7FF9] py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-purple-500/20"
              >
                Initialize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
