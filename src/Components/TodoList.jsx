import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [headingInput, setHeadingInput] = useState('');
    const [listInputs, setListInputs] = useState({});

    const handleAddTodo = () => {
        if (headingInput.trim() !== '') {
          setTodos([...todos, { heading: headingInput, lists: [] }]);
          setHeadingInput('');
        }
      };

    // Função para lidar com a adição de um novo item de lista a um cabeçalho de tarefa específico
    const handleAddList = (index) => {
        // Verifique se a entrada para o índice dado não está vazia ou apenas espaços em branco
        if (listInputs[index] && listInputs[index].trim() !== '') {
            const newTodos = [...todos]; // Crie uma cópia do array todos atual
            newTodos[index].lists.push(listInputs[index]); // Adicione o novo item de lista à lista do cabeçalho correspondente
            setTodos(newTodos); // Atualize o estado todos com o novo item de lista
            setListInputs({ ...listInputs, [index]: '' }); // Limpe o campo de entrada para esse índice
        }
    };
    // Função para atualizar o valor da entrada da lista para um índice de cabeçalho específico
    const handleListInputChange = (index, value) => {
        setListInputs({ ...listInputs, [index]: value }); // Atualize o estado listInputs para o índice correspondente
    };

    const handleDeleteTodo = (index) => {
        // Create a shallow copy of the current todos array
        const newTodos = [...todos];
        // Remove the todo at the specified index
        newTodos.splice(index, 1);
        // Update the state with the new array (without the deleted todo)
        setTodos(newTodos);
    };

    return (
        <>
        <div className="todo-container">
            <h1 className="title">My Todo List</h1>
            <div className="input-container">
            <input
                type="text"
                className="heading-input"
                placeholder="Enter heading"
                value={headingInput}
                onChange={(e)=> {setHeadingInput(e.target.value)}}
                
            />
            <button className="add-list-button" onClick={handleAddTodo}>Add Heading</button>
            </div>
        </div>
        <div className="todo_main">
            {todos.map((todo, index)=>(
                <div key={index} className='todo-card'>
                    <div className='heading_todo'>
                        <h3>{todo.heading}</h3>
                        <button className='delete-button-heading' onClick={()=>handleDeleteTodo(index)}>Delete Heading</button>
                    </div>
                    <div className='add_list'>
                    {/* Campo de entrada para adicionar um novo item sob um cabeçalho específico */}
                        <input
                        type="text"
                        className="list-input"
                        placeholder="Add List"
                        value={listInputs[index] || ''}// Use o valor do array listInputs com base no índice do cabeçalho atual
                        onChange={(e) => handleListInputChange(index, e.target.value)}/>
                    {/* Botão para adicionar o item da lista ao cabeçalho correspondente */}
                        <button className="add-list-button" onClick={() => handleAddList(index)}>Add List</button>
                    </div>

                    <ul>
                        {/* Itera sobre cada item da lista dentro da tarefa atual */}
                        {todo.lists.map((list, listIndex) => (
                        <li key={listIndex} className='todo_inside_list'>
                            {/* Exibe o conteúdo de texto do item da lista */}
                            <p>{list}</p>
                        </li>
                        ))}
                    </ul>
                </div> 
            ))}
        </div>
        </>
    );
};

export default TodoList;
