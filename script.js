const input = document.getElementById("todo-input")
const addbtn = document.getElementById("add-todo")
const list = document.getElementById("todo-list")

const saved = localStorage.getItem("todos");
const todos = saved ?JSON.parse(saved):[];

function savetodos(){
    localStorage.setItem("todos",JSON.stringify(todos));
}

function createtodonode(todo,index){
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change',()=>{
        todo.completed = checkbox.checked;

        //Change the todo if it is completed
        textSpan.style.textDecoration = todo.completed?"line-through":"";
        savetodos();
    })
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = "0 10px";
    console.log(textSpan.textContent)
    if(todo.completed){
        textSpan.style.textDecoration = "line-through";
    }

    textSpan.addEventListener('dblclick',()=>{
        const newText = prompt("Edit Todo",todo.text);
        if(newText!=null){
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            savetodos();
        }
    })

    const delbtn = document.createElement("button");
    delbtn.innerHTML = "Delete";
    delbtn.addEventListener('click',()=>{
        todos.splice(index,1);
        render();
        savetodos();
    })
    li.appendChild(textSpan);
    li.appendChild(checkbox);
    li.appendChild(delbtn);

    return li;

}

function render(){
    list.innerHTML = '';

    //Recreate  Each Item
    todos.forEach((todo,index) => {
        const node = createtodonode(todo,index);
        list.appendChild(node);
    });
}

function addtodo(){
    const text = input.value.trim();
    if(!text){
        return;
    }

    //push new todos to todo object
    todos.push({text: text,completed:false});
    input.value = "";
    render();
    savetodos();
}

addbtn.addEventListener("click",addtodo);
input.addEventListener("keydown",(e)=>{
    if(e.key == "Enter"){
        addtodo();
    }else{

    }
})
render();