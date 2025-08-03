import React, { useState } from "react";
import { todos } from "../data/todos";


export const Context = React.createContext(null);

const useCreateContext = function(props) {
    const [todoList,setTodoList] = useState(todos)


return {
    todoList,
    setTodoList
};

}




export const DataProiver = ({ children, ...props }) => {
    const context = useCreateContext(props);
    return <Context.Provider value={context}>{children}</Context.Provider>;
};