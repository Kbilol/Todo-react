
import { useContext, useState } from "react";
import { Search } from "../components/search/Search";

import { TodoList } from "../components/todoList/TodoList"
import { Context } from "../context/Data-prodiver";

export const SearchPage = () => {
    const { todoList, setTodoList } = useContext (Context);
    const [ search,setSearch ] = useState("");
    const [filtered,setFiltered] = useState(todoList);
    // const [todoList,setTodoList] = useState("");

    const handlerFilterTodoList = () => {
        setFiltered(todoList.filter(item => item.title.toLowerCase().includes(search.toLowerCase())))
    }

    const handlerSearch  = (e) => {
        setSearch(e.target.value)
        handlerFilterTodoList()
        console.log(search)
    }

    return (
        <div>
            <Search search = {search} handlerSearch = {handlerSearch}/>
            <TodoList todoList = { filtered } setTodoList = {setFiltered}/>
        </div>
    )
}