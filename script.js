const bgMusic = new Audio("Sounds/bgMusic.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.3;
const meow = new Audio("Sounds/meow.mp3");
const click = new Audio("Sounds/click.mp3");
const angry = new Audio("Sounds/angry.mp3");
//const rain = new Audio("Sounds/rain.mp3");
const thankyou = new Audio("Sounds/thankyou.mp3");
const Happy = new Audio("Sounds/Happy.mp3");
let language = "english";

function startStory() {
    bgMusic.play();
    document.getElementById("home").style.display = "none";
    document.getElementById("language").style.display = "block";
}

function english() {
    language = "english";
    document.getElementById("language").style.display = "none";
    document.getElementById("question").style.display = "block";
}

function hindi() {
    language = "hindi";
    document.getElementById("language").style.display = "none";
    document.getElementById("question").style.display = "block";
}

function forest() {
    document.getElementById("question").style.display = "none";
    document.getElementById("result").style.display = "block";
    if (language === "english") {
        document.getElementById("story").innerHTML = "🌲 The cat entered the forest and found a magical treasure!";
    } else {
        document.getElementById("story").innerHTML = "🌲 बिल्ली जंगल में गई और उसे एक जादुई खजाना मिला!";
    }
    setTimeout(function () {
        document.getElementById("result").style.display = "none";
        document.getElementById("catQuestion").style.display = "block";
    }, 3000);
}

function village() {
    document.getElementById("question").style.display = "none";
    document.getElementById("result").style.display = "block";
    if (language === "english") {
        document.getElementById("story").innerHTML = "🏠 The cat reached a friendly village and everyone gave it milk! 🥛";
    } else {
        document.getElementById("story").innerHTML = "🏠 बिल्ली एक प्यारे गाँव पहुँची और सबने उसे दूध पिलाया! 🥛";
    }
    setTimeout(function () {
        document.getElementById("result").style.display = "none";
        document.getElementById("catQuestion").style.display = "block";
    }, 3000);
}

function yesCat() {
    document.getElementById("catQuestion").style.display = "none";
    document.getElementById("result").style.display = "block";
    meow.play();
    document.getElementById("result").innerHTML = `
<p>📖 Progress: 1/6</p>
    <h1>📖 Part 1</h1>
    <h2>🐱 Luna's Journey Begins</h2>
    <img src="Image/Luna.png" width="300">
    <p id="storyText1"></p>
    <button onclick="part2()">Continue ➔</button>`;
    typeWriter(`Once there was a tiny kitten named Luna. She had no home and wandered through the streets, searching for food and a safe place to sleep.`, "storyText1");
}

function noCat() {
    document.getElementById("catQuestion").style.display = "none";
    document.getElementById("result").style.display = "block";
    angry.play();
    document.getElementById("result").innerHTML = `
    <h1>😾 Angry Cat!</h1>
    <img src="Image/Luna7.png" width="300">
    <p>Meow! How can you say NO!!!!!! 🙀</p>`;
}

function showCatQuestion() {
    document.getElementById("result").style.display = "none";
    document.getElementById("catQuestion").style.display = "block";
}

function part2() {
    //rain.play();
    document.getElementById("result").innerHTML = `
    <div class="progress">
    <div class="progress-bar" style="width:33%;"></div>
</div>
   <p>📖 Progress: 2/6</p>
    <h1>📖 Part 2</h1>
    <h2>A Rainy Night</h2>
    <img src="Image/Luna2.png" width="300">
    <p id="storyText2"></p>
    <button onclick="part3()">Continue ➔</button>`;
    typeWriter(`One rainy evening, Luna found a small cardboard box. It became her little home, but she still dreamed of finding a loving family.`, "storyText2");
}

function part3() {
    hearts();
    document.getElementById("result").innerHTML = `
    <div class="progress">
    <div class="progress-bar" style="width:50%;"></div>
</div>
<p>📖 Progress: 3/6</p>
    <h1>📖 Part 3</h1>
    <h2>New Owner</h2>
    <img src="Image/Luna3.png" width="300">
    <p id="storyText3">
    </p><button onclick="part4()">Continue ➔</button>`;
    typeWriter(`A girl found luna and take luna to her home, she gave him food, shelter and lot's of love 🥰.`, "storyText3");
}

function part4() {
    document.getElementById("result").innerHTML = `
    <div class="progress">
    <div class="progress-bar" style="width:66%;"></div>
</div>
<p>📖 Progress: 4/6</p>
    <h1>📖 Part 4</h1>
    <h2>Making Friends</h2>
    <img src="Image/Luna4.png" width="300">
    <p id="storyText4"></p><button onclick="part5()">Continue ➔</button>`;
    typeWriter(`There she made many new friends and they enjoyed a lot.`, "storyText4");
}

function part5() {
    document.getElementById("result").innerHTML = `
    <div class="progress">
    <div class="progress-bar" style="width:83%;"></div>
</div>
<p>📖 Progress: 5/6</p>
    <h1>📖 Part 5</h1>
    <h2>Luna's fate</h2>
    <img src="Image/Luna5.png" width="300">
    <p id="storyText5"></p>
    <button onclick="part6()">Continue ➔</button>`;
    typeWriter(`But what happened? Luna was playing near a river. She slipped into the water and struggled to breathe.`, "storyText5");
}

function part6() {
    Happy.play();
    thankyou.play();
    confetti({
  particleCount: 100,
  spread: 70,
  origin: { y: 0.6 }
});

setTimeout(() => {
  confetti({
    particleCount: 100,
    spread: 120,
    origin: { y: 0.5 }
  });
  //hearts();
}, 400);
    document.getElementById("result").innerHTML = `
    <div class="progress">
    <div class="progress-bar" style="width:100%;"></div>
</div>
<p>📖 Progress: 6/6</p>
    <h1>🏠 Part 6</h1>
    <h2>❤️ A HAPPY ENDING</h2>
    <img src="Image/Luna6.png" width="300">
    <p id="storyText6"></p>
    <h2>🎉 The End 🎉</h2>
    <button onclick="restartStory()">🔄 Play Again</button>`;
    typeWriter(`They found luna and take her to home, she became the part of a family. Luna was finally happy. 🐱❤️`, "storyText6");
}

function restartStory() {
    location.reload();
}

function typeWriter(text, id, speed = 30) {
    let i = 0;
    let element = document.getElementById(id);
    if (!element) return;
    element.innerHTML = "";
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        }
    }
    typing();
}
function celebrate() {
    confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.6 }
    });
}
function hearts() {
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            let heart = document.createElement("div");
            heart.className = "heart";
            heart.innerHTML = "❤️";
            heart.style.left = Math.random() * window.innerWidth + "px";
            heart.style.top = window.innerHeight + "px";

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 3000);

        }, i * 120);
    }
}
function toggleTheme(){

    document.body.classList.toggle("dark");

    const btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark")){
        btn.innerHTML = "☀️ Light Mode";
    }else{
        btn.innerHTML = "🌙 Dark Mode";
    }

}
function createPaw(){
    const paw=document.createElement("div");
    paw.className="paw";
    paw.innerHTML="🐾";

    paw.style.left=Math.random()*100+"vw";
    paw.style.animationDuration=(6+Math.random()*4)+"s";
    paw.style.fontSize=(20+Math.random()*15)+"px";

    document.body.appendChild(paw);

    setTimeout(()=>paw.remove(),10000);
}

setInterval(createPaw,1200);
// ===== Shooting Stars =====

function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
    } else {
        bgMusic.pause();
    }
}
function createFirefly(){

    const firefly=document.createElement("div");
    firefly.className="firefly";

    firefly.style.left=(Math.random()*100)+"vw";

    // Only appear in lower half
    firefly.style.top=(60+Math.random()*35)+"vh";

    firefly.style.setProperty("--x",
        (Math.random()*120)-60);

    firefly.style.setProperty("--y",
        -(40+Math.random()*60));

    firefly.style.animationDuration=
        (5+Math.random()*4)+"s";

    document.body.appendChild(firefly);

    setTimeout(()=>{
        firefly.remove();
    },9000);

}

setInterval(createFirefly,800);
function createStar(){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDuration=
    (2+Math.random()*4)+"s";

    document.body.appendChild(star);

}

for(let i=0;i<120;i++){

    createStar();

}
function createTwinkleStar(){

    const star = document.createElement("div");
    star.className = "twinkle-star";

    star.style.left = Math.random()*100 + "vw";
    star.style.top = Math.random()*100 + "vh";

    star.style.animationDuration =
        (1 + Math.random()*3) + "s";

    document.body.appendChild(star);
}

for(let i=0;i<150;i++){
    createTwinkleStar();
}
function createStars() {

    for(let i = 0; i < 120; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        star.style.animationDelay = Math.random() * 2 + "s";

        document.body.appendChild(star);
    }
}

createStars();
function createFirefly(){

    const firefly=document.createElement("div");
    firefly.className="firefly";

    firefly.style.left=Math.random()*100+"vw";
    firefly.style.top=(70+Math.random()*30)+"vh";

    firefly.style.animationDuration=
        (6+Math.random()*5)+"s";

    document.body.appendChild(firefly);

    setTimeout(()=>{
        firefly.remove();
    },11000);

}

setInterval(createFirefly,700);
function createCatEyes(){

    const eyes=document.createElement("div");
    eyes.className="cat-eyes";

    eyes.innerHTML=`
        <div class="eye left"></div>
        <div class="eye right"></div>
    `;

    // Temporary fixed position for testing
    eyes.style.left="70vw";
    eyes.style.top="35vh";

    document.body.appendChild(eyes);

    setTimeout(()=>{
        eyes.remove();
    },5000);

}

createCatEyes();
setInterval(createCatEyes,10000);
document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-0.5)*20;
    const y=(e.clientY/window.innerHeight-0.5)*20;

    document.querySelectorAll(".parallax").forEach((el,index)=>{

        const speed=(index+1)*0.2;

        el.style.transform=
        `translate(${x*speed}px,${y*speed}px)`;

    });

});
window.addEventListener("deviceorientation",(e)=>{

    const x=(e.gamma||0)/3;
    const y=(e.beta||0)/6;

    document.querySelectorAll(".parallax").forEach((el,index)=>{

        const speed=(index+1)*0.2;

        el.style.transform=
        `translate(${x*speed}px,${y*speed}px)`;

    });

});
window.onload = function () {
};