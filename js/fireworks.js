function openGift(){

document.querySelector(".gift").innerHTML="💝"

document.getElementById("message").style.display="block"
document.querySelector(".from").style.display="block"

createHearts()
startFireworks()

}

function openGift(){

document.querySelector(".gift").innerHTML="💝"

document.getElementById("message").style.display="block"
document.querySelector(".from").style.display="block"

playMusic()

createHearts()
startFireworks()

}

function playMusic(){

const iframe=document.getElementById("ytmusic")

iframe.src="https://www.youtube.com/embed/oU8dJ3S2DyI?start=27&autoplay=1&loop=1&playlist=oU8dJ3S2DyI"

}

/* ❤️ Hearts Rain */

function createHearts(){

setInterval(()=>{

const heart=document.createElement("div")

heart.innerHTML="❤️"

heart.style.position="fixed"
heart.style.left=Math.random()*100+"vw"
heart.style.top="-10px"
heart.style.fontSize="22px"
heart.style.pointerEvents="none"

document.body.appendChild(heart)

let fall=setInterval(()=>{

heart.style.top=parseInt(heart.style.top)+3+"px"

if(parseInt(heart.style.top)>window.innerHeight){

heart.remove()
clearInterval(fall)

}

},20)

},200)

}

/* 🎆 Fireworks */

const canvas=document.getElementById("fireworksCanvas")
const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight

let particles=[]

function startFireworks(){

setInterval(()=>{

let x=Math.random()*canvas.width
let y=Math.random()*canvas.height/2

for(let i=0;i<40;i++){

particles.push({

x:x,
y:y,
vx:(Math.random()-0.5)*6,
vy:(Math.random()-0.5)*6,
life:100

})

}

},700)

animate()

}

function animate(){

ctx.fillStyle="rgba(0,0,0,0.2)"
ctx.fillRect(0,0,canvas.width,canvas.height)

particles.forEach((p,i)=>{

p.x+=p.vx
p.y+=p.vy
p.life--

ctx.fillStyle="hsl("+Math.random()*360+",100%,60%)"
ctx.beginPath()
ctx.arc(p.x,p.y,3,0,Math.PI*2)
ctx.fill()

if(p.life<=0){

particles.splice(i,1)

}

})

requestAnimationFrame(animate)

}

