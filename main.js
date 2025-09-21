function UserInput (){
 userInput = document.getElementById("User-Input").value
 console.log(userInput)
}
function BotInput (){
 botInput = Math.floor((Math.random() * 100) & 3)
 console.log(botInput)
}
function CompareBotandUservalue(){
    if(userInput == botInput){
        console.log("draw")
    } else if(userInput == 0 && botInput == 2){
        console.log("User-win")
    } else if(userInput == 1 && botInput == 0){
        console.log("User-win")
    } else if(userInput == 2 && botInput == 1){
        console.log("user-win")
    } else {
        console.log("bot-win")
    }

}
function DisplayResult(){

}

function playgame(){
    userInput = document.getElementById("User-Input").value
 console.log(userInput)

 botInput = Math.floor((Math.random() * 100) & 3)
 console.log(botInput)

  if(userInput == botInput){
        console.log("draw")
    } else if(userInput == 0 && botInput == 2){
        console.log("User-win")
    } else if(userInput == 1 && botInput == 0){
        console.log("User-win")
    } else if(userInput == 2 && botInput == 1){
        console.log("user-win")
    } else {
        console.log("bot-win")
    }
}