import { useState } from "react";
import { Todoprovider} from "./contexts/index";
import Todos from "./Components/Todos";
import TodoItem from "./Components/Todoitem";

function App() {
  const [todos, settodos] = useState([]);

  const addtodo = (todo) => {
    settodos((prev) => {
      [{ id: Date.now, ...todo }, ...prev];
    });
  };

  const updatetodo = (id, todo) => {
    settodos((prev) =>
      prev.map((prevtodo) => (prevtodo.id === id ? todo : prevtodo))
    );
  };

  const deletetodo = (id) => {
    settodos((prev) => prev.filter((prevtodo) => prevtodo.id !== id));
  };

  const toggletodo = (id) => {
    settodos((prev) =>
      prev.map(
        (prevtodo) =>
          prevtodo.id === id
            ? { ...prevtodo, completed: !prevtodo.completed }
            : prevtodo
      )
    );
  };

  return(
  <Todoprovider value={{todos, addtodo , updatetodo , deletetodo , toggletodo}}>
    <div className="bg-[#172842] min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
                    <div className="mb-4">
                        <Todos/> 
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        <TodoItem/>
                    </div>
                </div>
            </div>
  </Todoprovider>
)}

export default App;
