let passwordOneEl = document.getElementById("password-one-el")
let passwordTwoEl = document.getElementById("password-two-el")
let generateBtn = document.getElementById("generate-btn")

const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

/*
function buildPassword()
{
    for (let i=0; i<16; i++)
    {
        let randomCharacter = Math.floor( Math.random() * 91 )
        passwordOne = passwordOne + characters[randomCharacter]
        randomCharacter = Math.floor( Math.random() * 91 )
        passwordTwo = passwordTwo + characters[randomCharacter]
    }
    console.log(passwordOne)
    console.log(passwordTwo)
}

buildPassword()
*/

generateBtn.addEventListener("click", function() {
    let passwordOne = ""
    let passwordTwo = ""
    for (let i=0; i<16; i++)
    {
        let randomCharacter = Math.floor( Math.random() * 91 )
        passwordOne = passwordOne + characters[randomCharacter]
        randomCharacter = Math.floor( Math.random() * 91 )
        passwordTwo = passwordTwo + characters[randomCharacter]
    }
    passwordOneEl.textContent = passwordOne
    passwordTwoEl.textContent = passwordTwo
})





