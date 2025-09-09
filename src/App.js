import React, {useState, useEffect} from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Form from './components/Form';
import Header from './components/Header';
import List from './components/List';
import {Context} from './Context';

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import 'firebase/compat/auth';
import { useAuth } from './components/useAuth';
import firebase from 'firebase/compat/app';

import 'firebase/compat/database';
import { useDB } from './components/useDB';



// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBnw3wA2hRXIUg5lzNIUUgDP8LbU5AwNE0",
  authDomain: "todo-628dc.firebaseapp.com",
  databaseURL: "https://todo-628dc-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "todo-628dc",
  storageBucket: "todo-628dc.appspot.com",
  messagingSenderId: "238273819866",
  appId: "1:238273819866:web:2c284d3d07803bc9d261e3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);


function App() {
  const [todos, setTodos] = useState([]);
 const authFirebase=firebase.auth;
  const auth=useAuth(authFirebase);
  const database=firebase.database();

  const todoData=useDB(database);
  console.log(todoData);

  

  const handlerClick=()=>console.log('click');

  useEffect(()=>{
    const  data=JSON.parse(localStorage.getItem('todos')) || [];
    setTodos(data);
  },[]);


  useEffect(()=>{
    document.addEventListener('click',handlerClick);
    if(todos.length>0){
    localStorage.setItem('todos',JSON.stringify(todos));
    // return ()=>{
    //   document.removeEventListener('click',handlerClick);
    // }
    }
  },[todos]);
  const toggleTodo=id=>{
    setTodos(todos.map(todo=>{
      if(todo.id===id){
        todo.completed=!todo.completed
      }
      return todo;
    }))
  }
const removeTodo=id=>{
  setTodos(todos.filter(todo=>{
    return todo.id!==id;
  }))
}




  return (
    <Context.Provider value={{toggleTodo, removeTodo}}>
      <div className="todo">
         <Header {...auth}/>

          <Form todos = {todos} 
              setTodos = {setTodos}
              authentification= {auth.authentification}
              logIn={auth.logIn}
              database={database}
              />

          <List todos = {todoData} />
      </div>
      </Context.Provider>
  );
}

export default App;
