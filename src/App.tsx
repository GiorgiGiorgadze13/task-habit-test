import { useState } from "react";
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


  const [habits, setHabits] = useState<Habit[]>([
    {
      id: "1",
      title: "Exercise",
      streak: 3,
      completedToday: false,
    },
  ]);


  return (
    <>
      <h1>Task & Habit Tracker</h1>

      {tasks.map(task => (
        <div key={task.id}>
          {task.title}
        </div>
      ))}

    </>
  );
}

export default App;