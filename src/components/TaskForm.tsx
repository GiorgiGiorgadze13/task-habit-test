import { useState } from "react";
import type { Priority, Task } from "../types";


interface TaskFormProps {
  onAddTask: (task: Task) => void;
}


function TaskForm({ onAddTask }: TaskFormProps) {


  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState("");


  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();


    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority,
      category
    };


    onAddTask(newTask);


    setTitle("");
    setCategory("");
  }


  return (
    <form onSubmit={handleSubmit}>

      <input
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setTitle(e.target.value)
        }
        placeholder="Task title"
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
        value={category}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setCategory(e.target.value)
        }
        placeholder="Category"
      />


      <button>
        Add Task
      </button>

    </form>
  );
}


export default TaskForm;