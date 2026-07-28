import type { Task } from "../types";
import TaskItem from "./TaskItem";


interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}


function TaskList({
  tasks,
  onToggle,
  onDelete
}: TaskListProps) {


  return (
    <div>

      <h2>Tasks</h2>

      {
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      }

    </div>
  );
}


export default TaskList;