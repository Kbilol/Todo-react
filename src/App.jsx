
import { useState } from 'react'
import { Container } from './components/container/Container'
import { CreateTodo } from './components/createTodo/CreateTodo'

import { TodoList } from './components/todoList/TodoList'

import { todos } from "./data/todos"
import { DetailTodo } from './components/detailTodo/DetailTodo'
import { DarkScreen } from './components/darkScreen/DarkScreen'
import { SideBar } from './components/sidebar/SideBar'

function App() {
  const [ todoList, setTodoList ] = useState(todos);
  
  return (
   <Container>
      
      <SideBar />

      <TodoList todoList = { todoList } setTodoList = { setTodoList } />

      <CreateTodo todoList = { todoList } setTodoList = { setTodoList } />
    
      {/* <DarkScreen>
        <DetailTodo />
      </DarkScreen> */}
      
   </Container>
  )
}

export default App
