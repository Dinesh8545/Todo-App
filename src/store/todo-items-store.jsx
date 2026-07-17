import { createContext, useReducer } from "react";
export const TodoItemsContext = createContext({
  todoItems: [],
  addNewItem: () => {},
  deleteItem: () => {},
});

const todoItemsreducer = (currTodoItems, action) => {
  let newtodoitems = currTodoItems;
  if (action.type === "New_ITEM") {
    newtodoitems = [
      ...currTodoItems,
      {
        name: action.payload.newItem,
        dueDate: action.payload.ItemDate,
      },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newtodoitems = currTodoItems.filter(
      (itemsaa) => itemsaa.name !== action.payload.itemName,
    );
  }
  return newtodoitems;
};

const TodoItemsContextProvider = ({ children }) => {
  const [todoItems, dispatchtodoItems] = useReducer(todoItemsreducer, []);
  const addNewItem = (newItem, ItemDate) => {
    const newactionobj = {
      type: "New_ITEM",
      payload: {
        newItem,
        ItemDate,
      },
    };
    dispatchtodoItems(newactionobj);
  };
  const deleteItem = (deleteditems) => {
    const deleteItemAction = {
      type: "DELETE_ITEM",
      payload: {
        itemName: deleteditems,
      },
    };
    dispatchtodoItems(deleteItemAction);
  };
  return (
    <TodoItemsContext.Provider
      value={{
        todoItems,
        addNewItem,
        deleteItem,
      }}
    >
      {children}
    </TodoItemsContext.Provider>
  );
};
export default TodoItemsContextProvider;
