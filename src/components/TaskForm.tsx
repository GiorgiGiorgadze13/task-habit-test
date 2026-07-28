import { useState } from "react";
import type { Priority, Task } from "../types";

interface TaskFormProps {
  onAddTask: (task: Task) => void;
}

function TaskForm({ onAddTask }: TaskFormProps) {

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState("");


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();


    if (!title.trim() || !category.trim()) {
      return;
    }


    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
      category,
    };


    onAddTask(newTask);


    setTitle("");
    setPriority("medium");
    setCategory("");
  };


  return (
    <form onSubmit={handleSubmit}>

      <h2>
        Add Task
      </h2>


      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
      />


      <select
        value={priority}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
          setPriority(e.target.value as Priority)
        }
      >

        <option value="low">
          Low
        </option>

        <option value="medium">
          Medium
        </option>

        <option value="high">
          High
        </option>

      </select>


      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setCategory(e.target.value)
        }
      />


      <button type="submit">
        Add Task
      </button>

    </form>
  );
}

export default TaskForm;