let playerScore = 0;
let computerScore = 0;
const usernamePattern=/^[a-zA-Z][a-zA-Z0-9_]{7,19}$/;
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let userName="";

let users = [
    {
        name: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
];

function login(){;
    let username=document.getElementById("loginUsername").value.trim();
    let email=document.getElementById("loginEmail").value.trim();
    if(!username.match(usernamePattern) || !email.match(emailPattern)){
        document.getElementById("loginApproved").innerText="Hibás felhasználónév vagy email cím!";
        return;
    }
    else if(user.name.toLowerCase()===username.toLowerCase() && user.email.toLowerCase()===email.toLowerCase()){
        document.getElementById("loginApproved").innerText="Sikeres bejelentkezés! Üdv, "+username;
        userName=username;
    }
}

function register() {
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const approved = document.getElementById("approved");

    if (!username.match(usernamePattern) || !email.match(emailPattern)) {
        approved.innerText = "Hibás felhasználónév vagy email cím!";
        return;
    }

    const alreadyRegistered = users.some(user =>
        user.name.toLowerCase() === username.toLowerCase() ||
        user.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyRegistered) {
        approved.innerText = "Ez a név vagy email cím már regisztrálva van!";
        return;
    }

    users.push({
        name: username,
        email: email,
        nyeresSzam: 0
    });
    userName = username;
    approved.innerText = "Sikeres regisztráció! Üdv, " + userName;
    document.getElementById("login").style.display = "none";
}
function jatek(playerChoice) {
    if (playerScore < 10 && computerScore < 10) {
        if(userName)
        if (playerChoice == "ko") {
            let rockChoosen = document.getElementById("rock")
            let paperChoosen = document.getElementById("paper")
            let scissorsChoosen = document.getElementById("scissors")
            rockChoosen.style.border = "3px solid red"
            paperChoosen.style.border = "none"
            scissorsChoosen.style.border = "none"
        }
        else if (playerChoice == "papir") {
            let rockChoosen = document.getElementById("rock")
            let paperChoosen = document.getElementById("paper")
            let scissorsChoosen = document.getElementById("scissors")
            paperChoosen.style.border = "3px solid red"
            rockChoosen.style.border = "none"
            scissorsChoosen.style.border = "none"
        }
        else if (playerChoice == "ollo") {
            let rockChoosen = document.getElementById("rock")
            let paperChoosen = document.getElementById("paper")
            let scissorsChoosen = document.getElementById("scissors")
            scissorsChoosen.style.border = "3px solid red"
            rockChoosen.style.border = "none"
            paperChoosen.style.border = "none"
        }


        let choices = ["ko", "papir", "ollo"]
        let random = Math.floor(Math.random() * 3)

        let computerChoice = choices[random]

        document.getElementById("computerChoiceImg").src = `img/${computerChoice}.png`

        if ((playerChoice == "ko" && computerChoice == "papir")
            || (playerChoice == "papir" && computerChoice == "ollo")
            || (playerChoice == "ollo" && computerChoice == "ko")
        ) {
            computerScore++
            let computerPoint = document.getElementById("computer-score")
            let result = document.getElementById("result")
            computerPoint.innerText = computerScore.toString();
            result.innerText = "Eredmény: A Számítógép Nyert!"
        }
        else if ((playerChoice == "ko" && computerChoice == "ollo")
            || (playerChoice == "papir" && computerChoice == "ko")
            || (playerChoice == "ollo" && computerChoice == "papir")
        ) {
            playerScore++
            let playerPoint = document.getElementById("player-score")
            let result = document.getElementById("result")
            result.innerText = "Eredmény: Te Nyertél!"
            playerPoint.innerText = playerScore.toString();
            if (playerScore === 10) {
                const currentUser = users.find(user => user.name === userName);
                if (currentUser) {
                    currentUser.nyeresSzam++;
                }
                document.getElementById("final").innerText = `Nyertél, ${userName}!`;
            }
        }
        else if (playerChoice == computerChoice) {
            let result = document.getElementById("result")
            result.innerText = "Eredmény: Döntetlen"
            //dontetlen
            // console.log("dontetlen")
        }
    }
    else if(playerScore==10){
        let finalWinner=document.getElementById("final")
        finalWinner.innerText=`Nyertél, ${userName}!`
    }
    else if(computerScore==10){
        let finalWinner=document.getElementById("final")
        finalWinner.innerText="A számítógép nyert"
    }
}
function resetGame() {
    window.location.reload();
}
