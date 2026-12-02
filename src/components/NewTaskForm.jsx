import TaskList from "./TaskList";
import Footer from "./Footer";

function Header() {
  return (
    <header className="header">
      <h1>todos</h1>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        autoFocus
      />
    </header>
  );
}

export default function NewTaskForm() {
  return (
    <section className="todoapp">
      <Header />
      <section className="main">
        <TaskList />
        <Footer />
      </section>
    </section>
  );
}
