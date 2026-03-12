let tanggal = new Date();
document.getElementById("tanggal").innerHTML =
tanggal.toLocaleDateString("id-ID");

function strengthProgram(){
alert("Program Strength: Bench Press, Squat, Deadlift");
}

function cardioProgram(){
alert("Program Cardio: Treadmill, Cycling, HIIT");
}

function trainerInfo(){
alert("Trainer kami siap membantu latihan Anda.");
}

function joinGym(){
alert("Terima kasih sudah memilih membership!");
}

/* navbar scroll */

window.addEventListener("scroll",function(){
document.querySelector(".navbar")
.classList.toggle("scrolled",window.scrollY>50);
});

/* scroll reveal */

function reveal(){
let reveals=document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let windowHeight=window.innerHeight;
let elementTop=reveals[i].getBoundingClientRect().top;
let visible=100;

if(elementTop<windowHeight-visible){
reveals[i].classList.add("active");
}

}
}

window.addEventListener("scroll",reveal);

/* counter */

let counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{
counter.innerText="0";

let updateCounter=()=>{
let target=+counter.getAttribute("data-target");
let c=+counter.innerText;

let increment=target/200;

if(c<target){
counter.innerText=Math.ceil(c+increment);
setTimeout(updateCounter,10);
}else{
counter.innerText=target;
}
};

updateCounter();
});

/* BMI CALCULATOR */

function calculateBMI(){

let height=document.getElementById("height").value;
let weight=document.getElementById("weight").value;

if(height=="" || weight==""){
document.getElementById("bmi-result").innerHTML="Please enter height and weight";
return;
}

height=height/100;

let bmi=weight/(height*height);
bmi=bmi.toFixed(1);

let category="";

if(bmi<18.5){
category="Underweight";
}
else if(bmi<25){
category="Normal";
}
else if(bmi<30){
category="Overweight";
}
else{
category="Obese";
}

document.getElementById("bmi-result").innerHTML=
"Your BMI: "+bmi+" ("+category+")";

}

/* DARK MODE */

function toggleTheme(){

document.body.classList.toggle("light-mode");

}

/* CALORIES CALCULATOR */

function calculateCalories(){

let activity=document.getElementById("activity").value;
let minutes=document.getElementById("minutes").value;

if(minutes==""){
document.getElementById("calorie-result").innerHTML="Enter duration";
return;
}

let calories=activity*minutes;

document.getElementById("calorie-result").innerHTML=
"Estimated Calories Burned: "+calories+" kcal";

}