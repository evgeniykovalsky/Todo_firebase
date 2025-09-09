import React, {useState} from 'react';

export default function Form ({todos, setTodos, authentification, logIn,database}) {
    const [todoTitle, setTodoTitle] = useState('');


    
    const sendData=(title, completed)=>{
        database.ref('todos').push().set({
            nameUser:authentification.displayName,
            email:authentification.email,
            title:title,
            completed:completed,
        });
    }

    const addTodo = event => {
        if (event.key === 'Enter' && todoTitle!=='' && todoTitle!==' ') {
            if(authentification){
                  setTodos([
                    ...todos,
                    {
                        id:Date.now(),
                        title: todoTitle,
                        completed: false
                    }
                   
                ])
                 
                setTodoTitle('');  
                sendData(todoTitle, false);
            }
            else{
                logIn();
            }
          
        }

       
    }

    return (
        <div className="form">
            <input type="text" 
                   placeholder="Введить завдання" 
                   value = {todoTitle}
                   onChange = {event => setTodoTitle(event.target.value)}
                   onKeyPress = {addTodo}/>
        </div>
    );
}