todoEle = document.getElementById("taskinfo")
btnEle = document.getElementById("btn")
tasklist = document.getElementById("tasklist")

btnEle.onclick = function(){
    if(todoEle.value.length == 0){
        alert("enter task details")
    }
    else{
        tasklist.innerHTML = tasklist.innerHTML+`
        <div class=task>
            <span id="work">${todoEle.value}</span>
            <button class="del"><i class="fa fa-trash"></i></button>
        </div>`
        let alltasks = document.querySelectorAll(".del")
        for(i=0;i<alltasks.length;i++){
            alltasks[i].onclick = function(){
                console.log(this)
                console.log(this.parentNode)
                this.parentNode.remove()
            }
        }
        todoEle.value = ""
    }
}