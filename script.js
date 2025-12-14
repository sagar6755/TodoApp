"use strict"
const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');
const addBtn = document.getElementById('add-btn');

let num = 1;
updateTodo();
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let todoText = e.target[0].value.trim();
    console.log(todoText);
    
    if(todoText === ''){
        alert('Please Enter a task to add');
    }else{
        addTodo(todoText);
       
    }


})

function addTodo(todo){
    let li = document.createElement('li');
    li.innerHTML = `<input type="checkbox" id="todo-${num}"><label for="todo-${num}"><svg class="check-btn" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" 
                    fill="#5f6368"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
                   <label class="text" for="todo-${num}">${todo} </label>
                </label>
                <svg class="delete-btn" onclick="dltFun(this)" xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" 
                    fill="#fff"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`
    todoListUL.appendChild(li);
    todoInput.value = "";
    num += 1;
    saveData()
}


function dltFun(todo){
    todo.parentElement.remove();
    saveData();
}

function saveData(){
    localStorage.setItem("data", todoListUL.innerHTML);
}

function updateTodo(){
    todoListUL.innerHTML = localStorage.getItem('data')
}


// 1. Approach
// todoListUL.addEventListener('click', (e)=>{
//     if(e.target.tagName === 'label'){
//         let toggleClass = document.querySelector('label');
//         toggleClass.toggleClass = 'completed'
//     }else if(e.target.tagName === 'svg'){
//         e.target.parentElement.remove();
//     }
// })


