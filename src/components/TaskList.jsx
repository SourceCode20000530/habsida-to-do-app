import Task from "./Task";

export default function TaskList() {
  return (
    <ul className="todo-list">
      <Task
        cls="completed"
        description="Completed task"
        date="created 17 seconds ago"
      />
      <Task
        cls="editing"
        description="Editing task"
        date="created 5 minutes ago"
      />
      <Task description="Active task" date="created 5 minutes ago" />
    </ul>
  );
}
