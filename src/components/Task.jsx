function IconButton({ cls }) {
  return <button className={cls}></button>;
}

function Label({ description, date }) {
  return (
    <label>
      <span className="description">{description}</span>
      <span className="created">{date}</span>
    </label>
  );
}

function View({ description, date }) {
  return (
    <div className="view">
      <input className="toggle" type="checkbox" />
      <Label description={description} date={date}></Label>
      <IconButton cls="icon icon-edit"></IconButton>
      <IconButton cls="icon icon-destroy"></IconButton>
    </div>
  );
}

export default function Task({ cls, description, date }) {
  if (cls === "editing") {
    return (
      <li className={cls}>
        <View description={description} date={date} />
        <input type="text" className="edit" defaultValue="Editing task" />
      </li>
    );
  }
  return (
    <li className={cls}>
      <View description={description} date={date} />
    </li>
  );
}
