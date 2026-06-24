import {useState} from 'react';
import '../styles/global.css'

type Todo = {
    title: string;
}

type props ={
    Todos: Todo[];
}

export default function Counter({Todos} : props){
    const [todos,SetTodos] = useState<string[]>(Todos.map((Todo) => Todo.title));
    const [inputValue, setInputValue] = useState<string>('');

    const addTodo = () => {
        if(inputValue.trim() !== ''){
            SetTodos([...todos, inputValue]);
            setInputValue('');
        }
    }
    return (
        <>
            <h1 style={{textAlign: 'center', margin: '24px'}}>Todo App</h1>
            <div style={{
            display: 'flex', 
            flexDirection: 'column',
            marginLeft: '96px' , 
            marginRight: '64px', 
            alignItems: 'space around', 
            justifyContent: 'center',
            backgroundColor: '#f0f0f0',
            padding: '5px',
            borderRadius: '5px',
            border: '1px solid #ccc' 
            }}>
            <div className="counter" style={{
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'space-between', 
                justifyContent: 'center'
                }}>
            <div  
            style={{ 
                display:'flex' , 
                padding: '5px',
                marginTop: '24px', 
                marginBottom: '10px',
                flexDirection: 'row', 
                justifyContent: 'space-between'
                }}>
                <input 
                type="text" 
                placeholder="Add a todo" 
                value={inputValue} 
                onChange={(e) => setInputValue(e.currentTarget.value)} 
                onKeyDown={(e) => {
                    if(e.key === 'Enter'){
                        addTodo();
                    } 
                }}
                style={{
                    marginRight: '10px', 
                    padding: '5px', 
                    width: '200px',
                    borderRadius: '5px', 
                    border: '1px solid #ccc'}}    
            />
            <button onClick={addTodo} style={{
                padding: '5px', 
                borderRadius: '5px', 
                border: '1px solid #ccc'}}>
                    Add Todo
            </button>
            </div>
            
            
            <ul>
                {
                    todos.map((todo) => (
                        <div style={{
                            display: 'flex', 
                            flexDirection: 'row', 
                            alignItems: 'center', 
                            justifyContent: 'space-between', 
                            margin: '5px',
                            backgroundColor: '#f9f9f9',
                            padding: '5px',
                            borderRadius: '5px',
                            border: '1px solid #ccc'
                        }}>
                            <li key={todo}>
                            {todo}
                            </li>
                            <span style={{marginRight: '10px'}}>
                                {/* <button onClick={() => 
                                SetTodos(todos.filter((t) => t !== todo))} 
                                style={{
                                    padding: '5px', 
                                    marginRight: '15px',
                                    borderRadius: '5px', 
                                    border: '1px solid #ccc'}}>
                                        Edit
                            </button> */}
                            <button onClick={() => 
                                SetTodos(todos.filter((t) => t !== todo))} 
                                style={{
                                    padding: '5px', 
                                    borderRadius: '5px', 
                                    border: '1px solid #ccc'}}>
                                        Delete
                            </button>
                            </span>
                            
                        </div>    
                    ))
                }
            </ul>
        </div>
        </div>

        </>
                
    );
}