let resetbutton = document.querySelector(".reset");
let lastmsg = document.querySelector(".msg-cont");

resetbutton.addEventListener("click", () => {
    console.log("reset");

})

const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6],
    [1, 4, 7],
    [2, 5, 8],
    [1, 4, 7]
];

const resetgame = ()=>{
    firstO = true;
    lastmsg.classList.add("hide");
    enablebtn();
}
let button = document.querySelectorAll(".btn");

let firstO = true

button.forEach(box => {
    box.addEventListener("click", () => {
        if (firstO === true) {
            box.innerText = "O";
            firstO = false;
        }
        else {
            box.innerText = "X"
            firstO = true;
        }
        box.disabled = true;
        checkwinner();
    })
})

const disablebtn = ()=>{
    for (let btn of button) {
        btn.disabled=true;
    }
}
const enablebtn = ()=>{
    for (let btn of button) {
        btn.disabled=false;
        btn.innerText="";
    }
}
const showWinner = (winner) =>{
    lastmsg.innerText = `congratulations winner is ${winner}`
    disablebtn();
}

const checkwinner = () => {
    for (const pattern of winPattern) {
        let pos1val = button[pattern[0]].innerText;
        let pos2val = button[pattern[1]].innerText;
        let pos3val = button[pattern[2]].innerText;
        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
            }
        }
    }
}
resetbutton.addEventListener("click", enablebtn);