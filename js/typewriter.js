const text = `Happy Birthday us insaan ko jo meri zindagi mein sabse zyada special hai ❤️

Aaj ka din mere liye aur bhi khaas hai, kyunki aaj us insaan ka birthday hai jiske hone se meri zindagi itni pyari aur meaningful ban gayi.

Aap meri life mein aaye aur pata hi nahi chala kab aap meri aadat, meri khushi aur meri sabse pyari feeling ban gaye.

Aapki smile mere liye bahut khaas hai. Jab aap khush hote ho na, to mujhe lagta hai jaise meri duniya hi perfect ho gayi. Bhagwan se hamesha yahi pray karti hu ki aap hamesha khush raho.

Aap sirf meri life ka part nahi ho… aap meri life ka sabse beautiful chapter ho. Aapke saath har moment cute aur special lagta hai, chahe wo chhoti si baat ho ya kuch pal ki mulakat.

Meri bas ek hi wish hai ki aapki life hamesha khushiyon se bhari rahe, aapke saare dreams poore ho, aur aapki smile kabhi kam na ho. Aur agar possible ho, to main hamesha aapke paas rahun… aapki smile ka reason ban kar.

Thank you meri life mein aane ke liye, aur mujhe itna pyar dene ke liye.

Once again Happy Birthday meri favourite person 💫
I really love you and you will always be special for me.`;

let i = 0;
const speed = 30;

function typeWriter(){
if(i < text.length){
document.getElementById("letter").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter, speed);
}
}

typeWriter();