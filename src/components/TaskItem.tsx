 import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({
  task,
  onToggle,
  onDelete,
}: TaskItemProps) {
  return (
    <div>

      <h3>
        {task.title}
      </h3>

      <p>
        Category: {task.category}
      </p>

      <p>
        Priority: {task.priority}
      </p>

      <p>
        Status: {task.completed ? "Completed ✅" : "Active ⏳"}
      </p>


      <button onClick={() => onToggle(task.id)}>
        {task.completed ? "Undo" : "Complete"}
      </button>


      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>

    </div>
  );
}

export default TaskItem;