let firstcontent = document.querySelector(".first-content")
let inputone = document.querySelector(".inputone")
let check1 = document.querySelector(".check1")
let check2 = document.querySelector(".check2")
let check3 = document.querySelector(".check3")
let btn1 = document.querySelector(".btn1")
let Name = document.querySelector(".Name")


let second = document.querySelector(".second")
let chance = document.querySelector(".chance")
let inputtwo = document.querySelector(".inputtwo")
let check4 = document.querySelector(".check4")
let check5 = document.querySelector(".check5")
let check6 = document.querySelector(".check6")
let btn2 = document.querySelector(".btn2")

let win = document.querySelector(".win")
let losser = document.querySelector(".losser")
let back = document.querySelector(".back")
let btn3 = document.querySelector(".btn3")


let count = 3

btn1.addEventListener("click", function(){
   if(!inputone.value){
    check1.innerHTML = "Something Input"
   }else if(isNaN(inputone.value)){
    check2.innerHTML = "Enter a number"
    check1.style.display = "none"

   }else if(inputone.value >10 && inputone.value>0){
    check3.innerHTML = "Pick 1 – 10"
    check2.style.display = "none"
   }
   else{
    firstcontent.style.display = "none"
    second.style.display = "block"
    chance.innerHTML =`Chance : ${count}`
   }
})

 
btn2.addEventListener("click", function(){
   
  if(!inputtwo.value){
    check4.innerHTML = "Something Input"
    
  } else if(isNaN(inputtwo.value)){
    check5.innerHTML = "Enter a number"
    check4.style.display = "none"
    
  } else if(inputtwo.value > 10 || inputtwo.value < 1){
    check6.innerHTML = "Pick 1 – 10"
    check4.style.display = "none"
    check5.style.display = "none"
    
  } else {
    if(count > 0){
      if(inputone.value == inputtwo.value){
        back.style.display = "block"
        win.innerHTML = "Your friend's genius!"
        second.style.display = "none"
      } else {
        count--
        chance.innerHTML = `Chance : ${count}`
        if(count == 0){
          back.style.display = "block"
          second.style.display = "none"
          losser.innerHTML = "Sorry, didn't match!"
        }
      }
    }
  }
})



btn3.addEventListener("click", function(){
   back.style.display = "none"
   firstcontent.style.display = "inline-block"
   inputone.value = ""
   inputtwo.value = ""
   chance.value = ""
   count = 3; 
   chance.innerHTML = `Chance : ${count}`;
   check1.innerHTML = "";
   check2.innerHTML = "";
   check3.innerHTML = "";
   check4.innerHTML = "";
   check5.innerHTML = "";
   check6.innerHTML = "";

   check1.style.display = "none";
   check2.style.display = "none";
   check3.style.display = "none";
   check4.style.display = "none";
   check5.style.display = "none";
   check6.style.display = "none";

   win.innerHTML = ""; 
   losser.innerHTML = ""; 
})