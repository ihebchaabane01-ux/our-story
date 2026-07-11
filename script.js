// كلمة السر
function checkPass() {

    const password = document.getElementById("pass").value;

    if (password === "jannah") {

      document.getElementById("loginPage").style.display = "none";

const intro = document.getElementById("introScreen");

intro.style.display = "flex";

setTimeout(() => {

    intro.style.opacity = "1";

},100);

setTimeout(() => {

    intro.style.opacity = "0";

},5000);

setTimeout(() => {

    intro.style.display = "none";

    document.getElementById("homePage").style.display = "block";
    
 typeWriter();


},6000);


        const text = "حبيت نعملك كادو بطريقة جديدةو unique يا روحي و يا عمري و راني نحبك و نموت عليك... ❤️";
        let i = 0;

        function typeWriter() {

            if (i < text.length) {

                document.getElementById("typing").innerHTML += text.charAt(i);
                i++;

                setTimeout(typeWriter, 70);

            }

        }

        typeWriter();

    } else {

        alert("❌ غالطة يا مصتكة😊");

    }

}

// إنشاء الأزهار
for (let i = 0; i < 25; i++) {

    const flower = document.createElement("div");

    flower.className = "flower";

    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.animationDuration = (5 + Math.random() * 6) + "s";

    flower.style.animationDelay = Math.random() * 5 + "s";

    document.body.appendChild(flower);

}// عداد الحب ❤️
const startDate = new Date("2022-03-15T00:00:00");

function updateCounter() {

    const now = new Date();

    let diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const years = Math.floor(days / 365);

    const months = Math.floor((days % 365) / 30);

    const remainingDays = (days % 365) % 30;

    const hours = now.getHours();

    const minutes = now.getMinutes();

    const seconds = now.getSeconds();

   document.getElementById("years").textContent = years;
document.getElementById("months").textContent = months;
document.getElementById("days").textContent = remainingDays;
document.getElementById("hours").textContent = hours;
document.getElementById("minutes").textContent = minutes;
document.getElementById("seconds").textContent = seconds;

}

setInterval(updateCounter, 1000);

updateCounter();
function startStory() {

    document.getElementById("startBtn").style.display = "none";

    document.getElementById("story").style.display = "block";
    const music = document.getElementById("music");
    music.currentTime = 15;

music.play().catch(() => {});

   document.getElementById("storyImage").src = memories[currentMemory].image;
document.getElementById("storyText").innerHTML = memories[currentMemory].text;
}const memories = [

    {
        image: "images/photo1.jpg",
        text: "🩷 أول تصويرة مع بعضنا."
    },

    {
        image: "images/photo2.jpg",
        text: "😍 أنت وقت فرحت بالكادو."
    },

    {
        image: "images/photo3.jpg",
        text: "😘💕 أول خرجة مع بعضنا."
    },

    {
        image: "images/photo4.jpg",
        text: "🩷❤️ أول عام نقراو فيه مع بعضنا."
    },

    {
        image: "images/photo5.jpg",
        text: "😂 هاملين فالايزات."
    },

    {
        image: "images/photo6.jpg",
        text: "🤗 عصافر حب."
    },

    {
        image: "images/photo7.jpg",
        text: "🫠🫠 فالشتاء."
    },

    {
        image: "images/photo8.jpg",
        text: "😂🥹 أكثر تصويرة متاعك تضحكني."
    },

    {
        image: "images/photo9.jpg",
        text: "🫣🫠 أكثر تصويرة نحسك مزة فيها."
    }

];

let currentMemory = 0;
function nextMemory() {
    // Preload memories images
memories.forEach(memory => {

    const img = new Image();

    img.src = memory.image;

});

    currentMemory++;

    if (currentMemory >= memories.length) {

        document.getElementById("story").style.display = "none";
        document.getElementById("ending").style.display = "block";

        return;
    }

    const img = document.getElementById("storyImage");
    const text = document.getElementById("storyText");

    img.style.opacity = "0";
    text.style.opacity = "0";

    setTimeout(() => {

        img.src = memories[currentMemory].image;
        text.innerHTML = memories[currentMemory].text;

        img.onload = () => {
            img.style.opacity = "1";
            text.style.opacity = "1";
        };

    }, 250);

}
function showFinalMessage() {

    document.getElementById("lastMessageBtn").style.display = "none";

    document.getElementById("finalMessage").style.display = "block";

    const text = `زوزتي... 🩷

إذا وصلتي لهنا، فهذا يعني إنك شفتي ذكرياتنا الكل اللي عشناها مع بعضنا.

يمكن التصاور هاذم شوية... أما إن شاء الله باش يزيدوا يوم بعد يوم، خاطر باش نكملوا حياتنا مع بعضنا ونصنعوا آلاف الذكريات الأجمل. 🤍

عيشك على كل لحظة فرحتني فيها، وعلى كل ضحكة رسمتها على وجهي، وعلى كل مرة كنتِ واقفة معايا وسند ليا.

نحححححححححبك برشاااااااااااااااااااااااا ❤️

ونتمنى من كل قلبي إنك تبقي ديما معايا، ونزيدوا نصنعوا ذكريات أجمل وأزين. 🌸

إلى أجمل إنسانة في حياتي...

❤️ مرام ❤️

إيهاب
15 / 03 / 2022 ♾️`;

    let i = 0;

    function typeWriter() {

        if (i < text.length) {

            document.getElementById("typeMessage").innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter,40);

        } else {

            setTimeout(showEnding,2000);

        }

    }

    typeWriter();

}

function showEnding(){

    document.getElementById("typeMessage").innerHTML =
    "<h1>The End?</h1>";

    setTimeout(()=>{

        document.getElementById("typeMessage").innerHTML =
        "<h1>No...</h1>";

    },2000);

    setTimeout(()=>{

        document.getElementById("typeMessage").innerHTML =
        "<h1>This is just the beginning... ❤️♾️</h1>";

    },4000);

}