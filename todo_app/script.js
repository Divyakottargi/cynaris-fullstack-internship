const taskInput = document.querySelector("#taskInput");

const addBtn = document.querySelector("#addBtn");

const taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];



// Display Tasks

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML=`

            <span>${task.text}</span>

            <button class="delete" data-index="${index}">
                Delete
            </button>

        `;

        li.setAttribute("data-index",index);

        taskList.appendChild(li);

    });

}



// Save Tasks

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}



// Add Task

addBtn.addEventListener("click",()=>{

    const text = taskInput.value.trim();

    if(text===""){

        alert("Enter a task");

        return;

    }

    tasks.push({

        text:text,

        completed:false

    });

    saveTasks();

    displayTasks();

    taskInput.value="";

});




// Event Delegation

taskList.addEventListener("click",(event)=>{

    const index = event.target.parentElement.dataset.index;

    // Delete

    if(event.target.classList.contains("delete")){

        tasks.splice(index,1);

    }

    // Complete

    else{

        tasks[index].completed = !tasks[index].completed;

    }

    saveTasks();

    displayTasks();

});



displayTasks();