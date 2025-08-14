const boxes=document.querySelectorAll(".box")
const reset=document.querySelector("#reset-btn")
const messageBox=document.getElementById("msginfo")
const buttonBox=document.getElementById("new-btn")

let turno=true;
const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]
const disableboxes=(()=>{
    for(box of boxes){
        box.disabled=true
    }
})
const checkwinner=(()=>{
    for( let item of winpattern){
        let pos1 = boxes[item[0]].innerText;
        let pos2 = boxes[item[1]].innerText;
        let pos3 = boxes[item[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            console.log("Player", pos1, "won!");
          
           messageBox.innerHTML = `Player ${pos1} wins!`;
            disableboxes()
        }
    }
   
})

boxes.forEach(box => {
    box.addEventListener('click',()=>{
        if(box.innerHTML===""){
        if(turno===true){
            box.innerHTML="O"
            turno=false
        }
        else{
            box.innerHTML="X"
              turno=true
        }}

        checkwinner()
         
    })
});

reset.addEventListener('click',()=>{
    boxes.forEach(element => {
        element.innerHTML = ""
    });
    messageBox.innerHTML ="Result"
    turno=true
})

buttonBox.addEventListener('click',()=>{
    for(box of boxes){
     box.disabled=false
    box.innerHTML = ""
    }
})