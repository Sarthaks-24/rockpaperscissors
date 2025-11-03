
const player = document.getElementById("player");
const comp =  document.getElementById("comp");
const options = document.querySelectorAll(".opt");
const play = document.getElementById("roll");
const result = document.getElementById("result");

const win = "You Win";
const loose = "You Loose";
const tie="It's a Tie"

let choosed = false;
let playAgain = false;
let choice = "";

function computer(){
    let options = ["rock","paper","scissor"];
    const ran = Math.floor(Math.random()*3);
    return options[ran];
}

options.forEach((button)=>{
    button.addEventListener("click",()=>{
       
        player.innerHTML = `<img src="imgs/${button.id}.png"  />`;
        choice = button.id;
        choosed=true;

    })
})

play.addEventListener("click",()=>{

    if(playAgain){
        play.textContent = "Play" 
        playAgain = false;
        play.style.marginLeft = "44%"
        player.innerHTML = "";
        comp.innerHTML = "";
        result.textContent="Result:";

    }else if(choosed){

        choosed=false;

        const ans = computer();
        comp.innerHTML= `<img src="imgs/${ans}.png"  />`

        let res = "";
        if(ans==choice){
                res=tie;
        }else if(choice=="rock"){
             res = ans=="paper"? loose:win;
        }else if(choice=="paper"){
            res = ans=="scissor"? loose:win;
        }else{
            res = ans=="rock"? loose:win;
        }

        result.textContent = `Result: ${res}`;

        play.textContent = "Play Again" 
        playAgain = true;
        play.style.marginLeft = "38%"

    }else{

        result.textContent= "Result: Please Select your choice first"
    }

    
})

