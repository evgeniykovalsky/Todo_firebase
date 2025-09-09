import { faTruckLoading } from '@fortawesome/free-solid-svg-icons';
import React from 'react';
import ListItem from './ListItem';



export default function List ({todos}) {
    
      if(!todos){
        return (
            <div className="todoList">loading...</div>
        
        );
      }
    return (
        <div className="todoList">
            <ul className="todo__items">

              {Object.keys(todos).map(item=><ListItem key = {Date.now()} elem={todos[item]} />)}




                {/* {todos.map(item => <ListItem key = {item.id} {...item} />)} */}
            </ul>
        </div>
    );
}