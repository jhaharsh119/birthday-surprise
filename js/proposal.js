function showProposal(){

document.getElementById("proposal").style.display = "block";

}

function moveNo(){

const btn = document.querySelector(".no");

const x = Math.random()*200 - 100;
const y = Math.random()*200 - 100;

btn.style.transform = "translate("+x+"px,"+y+"px)";

}