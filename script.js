let userscore = 0;
let compscore = 0;
const compsc = document.querySelector("#computer-score");
const usersc = document.querySelector("#user-score");
const btn = document.querySelector("#msg");

const drawgame = () => {
    console.log(" Game is Draw");
    // btn.innertext = "Game is Draw , Play again";
    btn.style.backgroundColor = "Grey";
    btn.innerText = "Game is Draw , Play again";
}


const comchoice = () => {
    let arr = ["rock", "paper", "scissor"];
    let num = Math.floor(Math.random() * 3);
    console.log(arr[num]);
    return arr[num];
}
const playgame = (userchoice, compid) => {
    let userwin = true;
    if (userchoice === "rock") {
        userwin = compid === "paper" ? false : true;
    } else if (userchoice === "paper") {
        userwin = compid === "scissor" ? false : true;
    } else if (userchoice === "scissor") {
        userwin = compid === "rock" ? false : true;
    }
    return userwin;
}
const choices = document.querySelectorAll(".choice");
choices.forEach((value) => {
    value.addEventListener("click", () => {
        console.log("Click");
        let userid = value.getAttribute("id");
        console.log(userid);
        let compid = comchoice();
        let result = playgame(userid, compid);
        if (userid === compid) {
            drawgame();
        } else if (result) {
            console.log("User Wins");
            btn.innerText = `You Choose ${userid} Computer Choose ${compid} You Win`;
            btn.style.backgroundColor = "Green";
            userscore++;
            usersc.innerText = userscore;

        } else {
            console.log("Computer Wins");
            btn.innerText = `You Choose ${userid} Computer Choose ${compid} You Loose , Play again`;
            btn.style.backgroundColor = "Red";
            compscore++;
            compsc.innerText = compscore;
        }
    })
});