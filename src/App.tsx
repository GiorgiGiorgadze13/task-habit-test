import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import type { Task, Habit } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Learn React",
      completed: false,
      priority: "high",
      category: "Study",
    },
    {
      id: "2",
      title: "Practice TypeScript",
      completed: true,
      priority: "medium",
      category: "Coding",
    },
  ]);

  const [habits] = useState<Habit[]>([
    {
      id: "1",
      title: "Exercise",
      streak: 3,
      completedToday: false,
    },
  ]);


  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");


  const addTask = (task: Task) => {
    setTasks((prev) => [...prev, task]);
  };


  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };


  const deleteTask = (id: string) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };


  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });


  return (
    <div>

      <h1>
        Task & Habit Tracker
      </h1>


      <TaskForm 
        onAddTask={addTask}
      />


      <div>
        <button 
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button 
          onClick={() => setFilter("active")}
        >
          Active
        </button>

        <button 
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>


      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />

    </div>
  );
}

export default App;