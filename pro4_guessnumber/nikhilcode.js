
// this is create code myself not copy and this is incomplet
const randomnumber=parseInt(Math.random()*10+1);
const submit=document.querySelector('#subt')
const userinput =document.querySelector('#guessfield')
const guessslot=document.querySelector('.guess')
const remaning=document.querySelector('.lastresult')
const loworhigh=document.querySelector('.low')
const startover=document.querySelector('.resultparas')

const p=document.createElement('p')
let prevguess=[];
let numguess=1;
let playgame=true;


if(playgame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        const guess=parseInt(userinput.value);
        validateguess(guess);
    })
}
function validateguess(guess){

}

function checkguess(guess){

}

function displayguess(guess){

}

function displaymessage(message){

}

function endgame(){
    
}

function newgame(){

}


