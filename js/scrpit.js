function onButtonClick(){

const taskeName = document.getElementById("input-taske-name").value
const taskDescrption = document.getElementById("input-taske-desc").value

console.log(taskeName)
console.log(taskDescrption)
const itemElement = document.createElement("li")
const listTaskElement = document.getElementById("ul-tasks")
itemElement.innerText = taskeName + " : " + taskDescrption


listTaskElement.appendChild(itemElement)


}