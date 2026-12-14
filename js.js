let playerScore = 0;
let computerScore = 0;
const usernamePattern = /^[a-zA-Z][a-zA-Z0-9_]{7,19}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let userName = "";

let users = [
    {
        name: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
];
function jatek(playerChoice) {
    if (!userName) {
        document.getElementById("result").innerText = "Előbb jelentkezz be vagy regisztrálj!";
        return;
    }

    if (playerScore < 10 && computerScore < 10) {
        let rockChoosen = document.getElementById("rock");
        let paperChoosen = document.getElementById("paper");
        let scissorsChoosen = document.getElementById("scissors");

        if (playerChoice === "ko") {
            rockChoosen.style.border = "3px solid red";
            paperChoosen.style.border = "none";
            scissorsChoosen.style.border = "none";
        } else if (playerChoice === "papir") {
            paperChoosen.style.border = "3px solid red";
            rockChoosen.style.border = "none";
            scissorsChoosen.style.border = "none";
        } else if (playerChoice === "ollo") {
            scissorsChoosen.style.border = "3px solid red";
            rockChoosen.style.border = "none";
            paperChoosen.style.border = "none";
        }

        let choices = ["ko", "papir", "ollo"];
        let random = Math.floor(Math.random() * 3);
        let computerChoice = choices[random];

        document.getElementById("computerChoiceImg").src = `img/${computerChoice}.png`;

        //Szamitogep nyer
        if (
            (playerChoice === "ko" && computerChoice === "papir") ||
            (playerChoice === "papir" && computerChoice === "ollo") ||
            (playerChoice === "ollo" && computerChoice === "ko")
        ) {
            computerScore++;
            document.getElementById("computer-score").innerText = computerScore.toString();
            document.getElementById("result").innerText = "Eredmény: A Számítógép Nyert!";

            if (computerScore === 10) {
                document.getElementById("final").innerText = "A számítógép nyert!";
            }
        }
        //En nyerek
         else if (
            (playerChoice === "ko" && computerChoice === "ollo") ||
            (playerChoice === "papir" && computerChoice === "ko") ||
            (playerChoice === "ollo" && computerChoice === "papir")
        ) {
            playerScore++;
            document.getElementById("player-score").innerText = playerScore.toString();
            document.getElementById("result").innerText = 'Eredmény: Nyertél, ' + userName;

            if (playerScore === 10) {
                const currentUser = users.find(
                    user => user.name.toLowerCase() === userName.toLowerCase()
                );
                if (currentUser) {
                    currentUser.nyeresSzam++;
                }
                document.getElementById("final").innerText = `Nyertél, ${userName}!`;
            }
        }
        //dontetlen
         else {
            document.getElementById("result").innerText = "Eredmény: Döntetlen";
        }
    }
}
function login(event) {
    if (event) {
        event.preventDefault();
    }

    let username = document.getElementById("loginUsername").value.trim();
    let email = document.getElementById("loginEmail").value.trim();
    let loginApproved = document.getElementById("loginApproved");
 
    if (!usernamePattern.test(username) || !emailPattern.test(email)) {
        loginApproved.innerText = "Hibás formátumú felhasználónév vagy email cím!";
        return;
    }
 
    let foundUser = users.find(
        user =>
            user.name.toLowerCase() === username.toLowerCase() &&
            user.email.toLowerCase() === email.toLowerCase()
    );
 
    if (foundUser) {
        userName = foundUser.name;
        loginApproved.innerText = "Sikeres bejelentkezés! Üdv, " + userName;
    } else {
        loginApproved.innerText = "Hibás felhasználónév vagy email cím! (Nincs ilyen regisztrált fiók)";
    }
}

function register(event) {
    if (event) {
        event.preventDefault();
    }

    let username = document.getElementById("registerUsername").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let registerApproved = document.getElementById("registerApproved");
 
    if (!usernamePattern.test(username) || !emailPattern.test(email)) {
        registerApproved.innerText = "Hibás felhasználónév vagy email cím formátum!";
        return;
    }
 
    let alreadyRegistered = users.some(
        user =>
            user.name.toLowerCase() === username.toLowerCase() ||
            user.email.toLowerCase() === email.toLowerCase()
    );
 
    if (alreadyRegistered) {
        registerApproved.innerText = "Ez a név vagy email cím már regisztrálva van!";
        return;
    }
 
    users.push({
        name: username,
        email: email,
        nyeresSzam: 0
    });
 
    userName = username;
    registerApproved.innerText = "Sikeres regisztráció! Üdv, " + userName;
 
    let loginSection = document.getElementById("login");
    if (loginSection) {
        loginSection.style.display = "none";
    }
}


function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById("player-score").innerText = "0";
    document.getElementById("computer-score").innerText = "0";
    document.getElementById("result").innerText = "";
    document.getElementById("final").innerText = "";
    document.getElementById("rock").style.border = "none";
    document.getElementById("paper").style.border = "none";
    document.getElementById("scissors").style.border = "none";
}
