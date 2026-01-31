let inputBox = document.getElementById("inputBox");
let listContainer = document.querySelector(".list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something!!");
    }
    else{
        let li = document.createElement("li")
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        // console.log(listContainer);
        let span = document.createElement("span")
        span.innerHTML = "&#10006"
        // console.log(span);
        li.appendChild(span)
        // let button = document.createElement("button")
        // button.innerHTML = "Edit"
        // li.appendChild(button)
         
    }
    inputBox.value = ''
    saveData();
}

listContainer.addEventListener("click",(e)=>{
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }  
});

function saveData(){
    localStorage.setItem("task",listContainer.innerHTML)
}
function showData(){
    listContainer.innerHTML = localStorage.getItem("task") 
}
showData();