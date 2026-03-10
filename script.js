let Userinput="";
let textInputBox=document.querySelector('#text-box');
function addToInput(value){
  Userinput+=value;
}

const btns=document.querySelectorAll(".button");
btns.forEach((button)=>{
  button.addEventListener('click',()=>{
    let value=button.id;
    addToInput(value);
    document.querySelector('#text-box').value=Userinput;
  })
})

const equaltoBtn=document.querySelector(".equalto-button");
equaltoBtn.addEventListener('click',()=>{
  Userinput=eval(Userinput);
  textInputBox.value=Userinput;
  
})

const clearBtn=document.querySelector(".clear-button");
clearBtn.addEventListener('click',()=>{
Userinput="";
textInputBox.value="";
})