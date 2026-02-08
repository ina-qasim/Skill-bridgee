import { useState } from "react";
import Statuscard from "../components/Statuscard";

export default function TaskManagerPage() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([
    // { id: 1, title: "Complete React Hooks Tutorial", date: "2026-01-10", priority: "high", completed: false },
    // { id: 2, title: "Build a Todo App", date: "2026-01-08", priority: "medium", completed: true },
    // { id: 3, title: "Study TypeScript Generics", date: "2026-01-12", priority: "high", completed: false },
    // { id: 4, title: "Mobile App Wireframing", date: "2026-01-15", priority: "medium", completed: false },
    // { id: 5, title: "Data Visualization Practice", date: "2026-01-05", priority: "low", completed: true },
    // { id: 6, title: "AI Ethics Reading", date: "2026-01-18", priority: "high", completed: false },
  ]);
  const [filter, setFilter] = useState("all");

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask,
        date: new Date().toISOString().split('T')[0],
        priority: "medium",
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const toggleCompleted = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks =
    filter === "completed"
      ? tasks.filter(task => task.completed)
      : tasks;

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="task-page">
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '8px' }}>Task Manager</h1>
        <p style={{ color: '#64748b', fontSize: '18px' }}>Organize and track your learning goals</p>
      </div>

      {/* STATS */}
      <div className="stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        <Statuscard icon="📋" name="Total Tasks" numb={stats.total} variant="purple" />
        <Statuscard icon="✓" name="Completed" numb={stats.completed} variant="green" />
        <Statuscard icon="⌛" name="Pending" numb={stats.pending} variant="blue" />
      </div>

      {/* INPUT SECTION */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="task-input"
          style={{ flex: 1, padding: '16px 20px' }}
        />
        <button onClick={handleAddTask} className="task-btn" style={{ padding: '0 32px' }}>
          Add Task
        </button>
      </div>

      {/* FILTERS */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: '8px 24px',
            borderRadius: '100px',
            border: 'none',
            background: filter === "all" ? '#ff7e1d' : '#e2e8f0',
            color: filter === "all" ? 'white' : '#475569',
            fontWeight: '700',
            cursor: 'pointer'
          }}
        >
          All
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            padding: '8px 24px',
            borderRadius: '100px',
            border: 'none',
            background: filter === "completed" ? '#ff7e1d' : '#e2e8f0',
            color: filter === "completed" ? 'white' : '#475569',
            fontWeight: '700',
            cursor: 'pointer'
          }}
        >
          Completed
        </button>
      </div>

      {/* TASK LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredTasks.map(task => (
          <div key={task.id} className="task-card" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px 24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleCompleted(task.id)}
                style={{ width: '22px', height: '22px', cursor: 'pointer', accentColor: '#ff7e1d' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  textDecoration: task.completed ? 'line-through' : 'none',
                  color: task.completed ? '#94a3b8' : '#0f172a'
                }}>
                  {task.title}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#94a3b8', fontSize: '13px' }}>📅 {task.date}</span>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    background: task.priority === 'high' ? '#ffe5e5' : task.priority === 'medium' ? '#fff4e5' : '#f0fdf4',
                    color: task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f97316' : '#22c55e'
                  }}>
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{ color: '#ef4444', fontSize: '24px', cursor: 'pointer', padding: '10px' }}
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
