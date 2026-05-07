const birthday = new Date("May 19, 2026 00:00:00").getTime();

const countdown = setInterval(function(){

const now = new Date().getTime();

const distance = birthday - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));

document.getElementById("countdown").innerHTML =
days + " Days Left 🎉";

if(distance < 0){

clearInterval(countdown);

document.getElementById("countdown").innerHTML =
"🎂 HAPPY BIRTHDAY 🎂";

}

},1000);



const dailyData = [

{
photo:"photo.jpg.jpeg",
message:"🎉 The countdown officially begins 😄"
},

{
photo:"photo2.jpg.jpeg",
message:" ✨ Still can't believe how amazing you are 💖"
},

{
photo:"photo3.jpg.jpeg",
message:"10 days left 🌸 Every memory with you is special"
},

{
photo:"photo4.jpg.jpeg",
message:"9 days left 💫 Thank you for always being there"
},

{
photo:"photo5.jpg.jpeg",
message:" 🎈 Life gets better around you 😎"
},

{
photo:"photo6.jpg.jpeg",
message:"🌙 So many laughs, so many memories 😂"
},

{
photo:"photo7.jpg.jpeg",
message:"💖 One of the rarest people ever"
},

{
photo:"photo7.jpg.jpeg",
message:" ✨ Your smile literally fixes bad days"
},

{
photo:"photo9.jpg.jpeg",
message:" 🎂 The excitement is getting real 😄"
},

{
photo:"photo3.jpg.jpeg",
message:" 🎉 Something special is waiting for you 👀"
},

{
photo:"photo2.jpg.jpeg",
message:"💫 Almost your day bestie 😎"
},

{
photo:"photo.jpg.jpeg",
message:"❤️ Tomorrow is finally your day 🎂"
}

];

const currentDay = new Date().getDate();

const todayData =
dailyData[currentDay % dailyData.length];

document.querySelector(".photo").src =
todayData.photo;

document.querySelector(".message").innerHTML =
todayData.message;



const todayDate = new Date();

const birthdayMonth = 4;
const birthdayDay = 19;

if(
todayDate.getMonth() === birthdayMonth &&
todayDate.getDate() === birthdayDay
){

document.body.innerHTML = `

<div class="birthday-screen">

<h1 class="birthday-title">
🎂 HAPPY BIRTHDAY 🎂
</h1>

<p class="birthday-text">
You deserve all the happiness in the world 💖
</p>

<div class="cake">🎂</div>

<div class="celebrate">
🎉 🎊 ✨ 💖 🎈
</div>

</div>

`;

}



function playMusic(){

document.getElementById("music").play();

}



window.onload = () => {

confetti({

particleCount:200,
spread:180,
origin:{ y:0.6 }

});

};



function showSurprise(){

confetti({

particleCount:250,
spread:200

});

alert(
"You are honestly one of the most amazing people in my life 💖"
);

}



document.addEventListener("mousemove",(e)=>{

const sparkle = document.createElement("div");

sparkle.classList.add("sparkle");

sparkle.style.left = e.clientX + "px";
sparkle.style.top = e.clientY + "px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},1000);

});