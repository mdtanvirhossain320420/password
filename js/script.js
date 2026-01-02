// guess the number 


let secretNumber = Math.floor(Math.random()*20)+1

let checkBtn = document.getElementById('checkBtn')

checkBtn.addEventListener('click', function(){
    let userInput = document.getElementById('guess').value
    let message = document.getElementById('message')

    if(isNaN(userInput)){
        message.textContent = 'Please Enter number Only'
    }
    else if(secretNumber == userInput){
        message.textContent = ' Congratulations'
    }
    else if(userInput > secretNumber){
        message.textContent = 'Too High'
    }
    else if(userInput < secretNumber){
        message.textContent = 'Too Low'
    }
    
})


// random password generator



let generateBtn = document.getElementById('btn')
let result = document.getElementById('result')
generateBtn.addEventListener('click' , function(){
    let length = document.getElementById('length').value
    let character = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()";
    let password = ''
    

    for(i = 0 ; i<length; i++){
        let randomIndex = Math.floor(Math.random()* character.length)
       
        password +=  character[randomIndex]
    }
        
    result.textContent = password
})
