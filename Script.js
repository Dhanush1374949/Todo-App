const enter=document.getElementById('Enter');
const task=document.getElementById('task');
const tasklist=document.getElementById('taskList');



let tasks=[];

tasks=JSON.parse(localStorage.getItem("tasks"));
load();

enter.onclick=()=>
{    
    const taskValue = task.value.trim();
    if (taskValue === "") return;
    tasks.push(taskValue);
    load();
    saveT();
    task.value=""

}

function load(){

    tasklist.innerHTML = "";  
    tasks.forEach((taskValue,index) => {
    let list = document.createElement("li");
    list.innerText = taskValue;
spanEl=document.createElement("span")


 



let deleteBtn =document.createElement("i");
deleteBtn.classList.add("fas","fa-trash");
deleteBtn.onclick = () => {
    tasks.splice(index,1); 
    saveT();
    load();
};
     

     




let editBtn =document.createElement("i");
editBtn.classList.add("fas","fa-edit");
editBtn.onclick = () => {
 let editValue = prompt("Enter the new task:", taskValue);
    if (editValue.trim() !== "")
          {
            tasks[index] = editValue.trim();
            saveT();
            load();
         }
     };

let reloadBtn =document.createElement("i");
reloadBtn.classList.add("fas","fa-rotate");
reloadBtn.onclick = () => {
    tasks.splice(taskValue);  
    saveT();
    load();
    
};


spanEl.appendChild(reloadBtn);
spanEl.appendChild(editBtn);
spanEl.appendChild(deleteBtn);
list.appendChild(spanEl);
tasklist.appendChild(list);


})
};


function saveT(){
    localStorage.setItem("tasks", JSON.stringify(tasks));

}



// const Edit=document.getElementById('Edit');











