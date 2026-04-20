import React, { useEffect, useState } from "react";

const SUBJECTS_KEY = "studyos_subjects_v1";

const readSubjects = () => {
  try {
    const raw = localStorage.getItem(SUBJECTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const Subjects = () => {
  const [subjects, setSubjects] = useState(() => readSubjects());
  const [showSubModal, setShowSubModal] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const [newSubName, setNewSubName] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");
  const [selectedColor, setSelectedColor] = useState("#8B7FF9");

  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskToughness, setNewTaskToughness] = useState("Medium");

  const colors = [
    "#8B7FF9",
    "#F9A8D4",
    "#6EE7B7",
    "#FCA5A5",
    "#93C5FD",
    "#D8B4FE",
    "#FDE047",
  ];
  const statuses = ["NOT STARTED", "ONGOING", "COMPLETED"];

  // --- Logic for Header Counters ---
  const totalSubjects = subjects.length;
  const totalTopics = subjects.reduce((acc, sub) => acc + sub.tasks.length, 0);

  const addSubject = () => {
    if (!newSubName) return;
    setSubjects([
      ...subjects,
      {
        id: Date.now(),
        name: newSubName,
        priority: newPriority,
        color: selectedColor,
        tasks: [],
      },
    ]);
    setNewSubName("");
    setNewPriority("Medium");
    setShowSubModal(false);
  };

  const addTopic = (subId) => {
    if (!newTaskName) return;
    setSubjects(
      subjects.map((sub) =>
        sub.id === subId
          ? {
              ...sub,
              tasks: [
                ...sub.tasks,
                {
                  id: Date.now(),
                  name: newTaskName,
                  toughness: newTaskToughness,
                  status: "NOT STARTED",
                },
              ],
            }
          : sub,
      ),
    );
    setNewTaskName("");
  };

  const toggleStatus = (subId, taskId) => {
    setSubjects(
      subjects.map((sub) => {
        if (sub.id === subId) {
          return {
            ...sub,
            tasks: sub.tasks.map((task) => {
              if (task.id === taskId) {
                const currentIndex = statuses.indexOf(task.status);
                const nextIndex = (currentIndex + 1) % statuses.length;
                return { ...task, status: statuses[nextIndex] };
              }
              return task;
            }),
          };
        }
        return sub;
      }),
    );
  };

  const handleToggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  useEffect(() => {
    localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
  }, [subjects]);

  return (
    <div className="p-10 relative z-10 max-w-7xl mx-auto">
      <header className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-5xl font-black text-white uppercase tracking-tighter">
            Subjects
          </h2>
          <p className="text-gray-500 font-mono text-sm mt-2">
            // {totalSubjects} {totalSubjects === 1 ? "subject" : "subjects"} •{" "}
            {totalTopics} {totalTopics === 1 ? "topic" : "topics"}
          </p>
        </div>
        <button
          onClick={() => setShowSubModal(true)}
          className="bg-[#8B7FF9] text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg"
        >
          + Subject
        </button>
      </header>

      {subjects.length === 0 ? (
        <div className="min-h-[240px] flex items-center justify-center">
          <p className="text-gray-500 font-mono text-lg">Let's Get Started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              className="bg-[#1A1728]/60 border-2 rounded-3xl transition-all overflow-hidden flex flex-col"
              style={{ borderColor: sub.color + "44" }}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <span
                    className="px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest border"
                    style={{ color: sub.color, borderColor: sub.color + "66" }}
                  >
                    {sub.priority} Priority
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleExpand(sub.id)}
                      className="text-gray-500 hover:text-white transition-transform"
                      style={{
                        transform:
                          expandedId === sub.id
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                      }}
                    >
                      ▼
                    </button>
                    <button
                      onClick={() =>
                        setSubjects(subjects.filter((s) => s.id !== sub.id))
                      }
                      className="text-gray-500 hover:text-red-400"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {sub.name}
                </h3>
                <p className="text-xs text-gray-500 font-mono mt-1">
                  // {sub.tasks.length} topics
                </p>
              </div>

              {expandedId === sub.id && (
                <div className="px-6 pb-6 border-t border-[#2A253E] bg-[#0B0914]/40">
                  <div className="flex justify-between items-center py-4">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Topic Manager
                    </h4>
                    <button
                      onClick={() =>
                        setSubjects(
                          subjects.map((s) =>
                            s.id === sub.id ? { ...s, tasks: [] } : s,
                          ),
                        )
                      }
                      className="text-[9px] text-red-400/60 hover:text-red-400 font-bold uppercase"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="bg-[#13111C] border border-[#2A253E] p-4 rounded-2xl mb-4">
                    <input
                      type="text"
                      placeholder="Topic Name..."
                      className="w-full bg-transparent border-b border-[#2A253E] pb-2 mb-4 text-sm text-white outline-none focus:border-[#8B7FF9]"
                      value={newTaskName}
                      onChange={(e) => setNewTaskName(e.target.value)}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-1">
                        {["Easy", "Medium", "Hard"].map((t) => (
                          <button
                            key={t}
                            onClick={() => setNewTaskToughness(t)}
                            className={`px-2 py-1 rounded-md text-[10px] font-bold border transition-all ${newTaskToughness === t ? "bg-[#8B7FF9] border-[#8B7FF9] text-white" : "border-[#2A253E] text-gray-500"}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => addTopic(sub.id)}
                        className="bg-[#8B7FF9] text-white px-4 py-1.5 rounded-lg text-xs font-bold"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {sub.tasks.map((task) => (
                      <div
                        key={task.id}
                        className="group flex items-center justify-between bg-[#1A1728] p-3 rounded-xl border border-[#2A253E]"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: sub.color }}
                          />
                          <span className="text-sm text-gray-300">
                            {task.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleStatus(sub.id, task.id)}
                            className={`text-[9px] font-bold uppercase transition-colors px-2 py-1 rounded-md ${
                              task.status === "COMPLETED"
                                ? "text-green-400 bg-green-400/10"
                                : task.status === "ONGOING"
                                  ? "text-blue-400 bg-blue-400/10"
                                  : "text-gray-600"
                            }`}
                          >
                            {task.status}
                          </button>
                          <button
                            onClick={() =>
                              setSubjects(
                                subjects.map((s) =>
                                  s.id === sub.id
                                    ? {
                                        ...s,
                                        tasks: s.tasks.filter(
                                          (t) => t.id !== task.id,
                                        ),
                                      }
                                    : s,
                                ),
                              )
                            }
                            className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-500 text-xs transition-all"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showSubModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#1A1728] border border-[#2A253E] p-8 rounded-3xl w-full max-w-md shadow-2xl">
            <h3 className="text-2xl font-black text-white uppercase mb-6">
              New Subject
            </h3>
            <input
              type="text"
              placeholder="e.g. Thermodynamics"
              className="w-full bg-[#0B0914] border border-[#2A253E] p-4 rounded-xl mb-6 text-white outline-none focus:border-[#8B7FF9]"
              value={newSubName}
              onChange={(e) => setNewSubName(e.target.value)}
            />

            <label className="text-[10px] font-bold text-gray-500 uppercase mb-3 block">
              Priority
            </label>
            <div className="flex gap-2 mb-6">
              {["Low", "Medium", "High"].map((p) => (
                <button
                  key={p}
                  onClick={() => setNewPriority(p)}
                  className={`flex-1 py-2 rounded-xl text-[10px] font-bold border transition-all ${newPriority === p ? "bg-[#8B7FF9] border-[#8B7FF9] text-white" : "border-[#2A253E] text-gray-500"}`}
                >
                  {p}
                </button>
              ))}
            </div>

            <label className="text-[10px] font-bold text-gray-500 uppercase mb-3 block">
              Color Theme
            </label>
            <div className="flex flex-wrap gap-2 mb-8">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-8 h-8 rounded-lg transition-all border-2 ${selectedColor === c ? "border-white scale-110" : "border-transparent opacity-60"}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowSubModal(false)}
                className="flex-1 text-gray-500 font-bold hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addSubject}
                className="flex-1 bg-[#8B7FF9] py-3 rounded-xl text-white font-bold hover:opacity-90"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subjects;
