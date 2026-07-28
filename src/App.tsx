import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import HabitTracker from "./components/HabitTracker";
import type { Task, Habit } from "./types";

function App() {

  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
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
        ];
  });


  const [habits, setHabits] = useState<Habit[]>(() => {
    const savedHabits = localStorage.getItem("habits");

    return savedHabits
      ? JSON.parse(savedHabits)
      : [
          {
            id: "1",
            title: "Exercise",
            streak: 3,
            completedToday: false,
          },
        ];
  });



  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");



  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);



  useEffect(() => {

    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );

  }, [habits]);




  const addTask = (task: Task) => {

    setTasks((prev) => [
      ...prev,
      task
    ]);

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





  const markHabitDone = (id: string) => {

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              streak: habit.streak + 1,
              completedToday: true,
            }
          : habit
      )
    );

  };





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




      <HabitTracker
        habits={habits}
        onMarkDone={markHabitDone}
      />



    </div>
  );
}

export default App;