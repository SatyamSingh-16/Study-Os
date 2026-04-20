/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const StudyContext = createContext(null);

const TASKS_KEY = "studyos_tasks_v1";
const REVISION_KEY = "studyos_revision_v1";

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

const defaultTasks = [];

export function StudyProvider({ children }) {
  const [tasks, setTasks] = useState(() => readJson(TASKS_KEY, defaultTasks));
  const [revision, setRevision] = useState(() =>
    readJson(REVISION_KEY, []),
  );

  useEffect(() => {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(REVISION_KEY, JSON.stringify(revision));
  }, [revision]);

  const api = useMemo(
    () => ({
      tasks,
      revision,

      addTask: ({ name, subject, due }) => {
        if (!name) return;
        const newTask = {
          id: Date.now(),
          name,
          priority: "High",
          subject: subject || "General",
          due: due || "No Date",
          status: "Pending",
          color: "#8B7FF9",
        };
        setTasks((prev) => [...prev, newTask]);
      },

      deleteTask: (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
      },

      toggleTaskCompletion: (id) => {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === id
              ? { ...t, status: t.status === "Completed" ? "Pending" : "Completed" }
              : t,
          ),
        );
      },

      addRevisionItem: ({ task, dueAt, status }) => {
        if (!task) return;
        const newItem = {
          id: Date.now(),
          task,
          dueAt: dueAt || "",
          status: status || "Not Started",
        };
        setRevision((prev) => [...prev, newItem]);
      },

      deleteRevisionItem: (id) => {
        setRevision((prev) => prev.filter((r) => r.id !== id));
      },

      updateRevisionStatus: (id, status) => {
        setRevision((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status } : r)),
        );
      },

      counts: {
        tasksTotal: tasks.length,
        tasksCompleted: tasks.filter((t) => t.status === "Completed").length,
        tasksPending: tasks.filter((t) => t.status !== "Completed").length,

        revisionTotal: revision.length,
        revisionCompleted: revision.filter((r) => r.status === "Completed")
          .length,
        revisionPending: revision.filter((r) => r.status !== "Completed")
          .length,
      },
    }),
    [revision, tasks],
  );

  return <StudyContext.Provider value={api}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error("useStudy must be used inside StudyProvider");
  return ctx;
}

