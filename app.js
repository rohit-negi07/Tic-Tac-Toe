let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#rst-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) =>{
    box.addEventListener("click", ()=>{
        // console.log("box was clicked!");
        if(turnO){
            box.style.color = "green";
            box.innerText="O";
            turnO=false;

        } else{
            box.style.color = "red";
            box.innerText="X";
            turnO=true;
        }
        box.disabled= true;

        checkWinner();
    });
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) =>{
    msg.innerText = `Congrats, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () =>{
    for(let pattern of winPattern){
        // console.log(pattern[0], pattern[1], pattern[2]);
        let post1 = boxes[pattern[0]].innerText;
        let post2 = boxes[pattern[1]].innerText;
        let post3 = boxes[pattern[2]].innerText;

        if(post1 != "" && post2 != "" && post3 != ""){
            if(post1 === post2 && post2 === post3){
                // console.log("winner", post1);

                showWinner(post1);
            }
        }
    } 
};

newGameBtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);