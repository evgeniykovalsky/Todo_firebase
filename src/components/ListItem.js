// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, {useContext} from 'react';
import { Context } from '../Context';

export default function ListItem ({elem}) {

 const {toggleTodo, removeTodo} =useContext(Context);
 //const {removeTodo} =useContext(Context);

    const statusTodoItem = () => {
        if (elem.completed) {
            return 'todo__item todo__completed'
        }
        else {
            return 'todo__item'
        }
    }

    return (
        
        <li className={statusTodoItem()}> {elem.title} 
        <div className='buttons'>
        <p onClick={()=>toggleTodo(elem.title)}>Completed</p>
        <p onClick={()=>removeTodo(elem.title)}>delete</p> </div> </li>
       
        
    );
}