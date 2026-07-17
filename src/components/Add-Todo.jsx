import { useState, useRef, useContext } from "react";
import styles from "./Add-Todo.module.css";
import { MdLibraryAdd } from "react-icons/md";
import { TodoItemsContext } from "../store/todo-items-store";
function AddTodo() {
  const { addNewItem } = useContext(TodoItemsContext);
  const todoNameElement = useRef();
  const dueDateElement = useRef();
  
  const handleDataChange = (event) => {
    event.preventDefault();
    const NameInput = todoNameElement.current.value;
    const DateInput = dueDateElement.current.value;
    addNewItem(NameInput, DateInput);
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";

  };
  return (
    <div className="container text-center">
      <form onSubmit={handleDataChange} className="row Kg-row">
        <div className="col-6">
          <input
            className={styles.Input}
            type="text"
            ref={todoNameElement}
            placeholder="Enter ToDo Here"
          />
        </div>
        <div className="col-4">
          <input
            className={styles.Input}
            type="date"
            ref={dueDateElement}
          />
        </div>
        <div className="col-2">
          <button className="btn btn-success Kg-button">
            <MdLibraryAdd />
          </button>
        </div>
      </form>
    </div>
  );
}
export default AddTodo;
