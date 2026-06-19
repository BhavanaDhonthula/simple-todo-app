import './index.css'

const TodoItem = props => {
  const {eachTodo, deleteTodoFromSimpleTodo} = props
  const {id, title} = eachTodo

  const deleteTodo = () => {
    console.log(id)
    deleteTodoFromSimpleTodo(id)
  }

  return (
    <li className="todo-item">
      <div className="title-container">
        <p className="todo-content">{title}</p>
      </div>
      <div className="btn-container">
        <button type="button" className="delete-btn" onClick={deleteTodo}>
          Delete
        </button>
      </div>
    </li>
  )
}
export default TodoItem
