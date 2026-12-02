import TaskFilters from "./TasksFilters";

export default function Footer() {
  return (
    <footer className="footer">
      <span className="todo-count">1 items left</span>
      <TaskFilters />
      <button className="clear-completed">Clear completed</button>
    </footer>
  );
}
