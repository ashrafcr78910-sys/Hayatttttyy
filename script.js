function checkPass() {
    let pass = document.getElementById("pass").value;

    if (pass === "1952007") {
        document.getElementById("login").style.display = "none";
        document.getElementById("content").style.display = "block";

        startSite();
    } else {
        alert("❌ غلط");
    }
}

/* تشغيل الموقع */
function startSite() {

    // موسيقى
    let bg = document.getElementById("bg");
    bg.volume = 0.3;
    bg.play();

    // صوت
    document.getElementById("voice").play();

    // كتابة الرسالة
    typeWriter();

    // ورود
    setInterval(createPetal, 300);
}

/* الرسالة */
let text = `احلى هابي بيرث داي لأجمل وألطف بنوته في الدنيا كلها 💕

كل سنة وانتي طيبة يا عيوني وكل سنة وانتي طيبة وكل سنة وانتي معايا وقريبين من بعض ❤️

كل سنة وانتي روح قلبي وحياتي ولولو اللي بحبها جدًا 💖

إنتي الطفلة اللي بخاف عليها والعاقلة اللي باخد رأيها في كل حاجة ❤️

إنتي أكبر داعم ليا وأكتر حد يستاهل كل الحب والخير 💕

ربنا يخليكي ليا ويحفظك من كل شر 🌸

وبحبك جدًا أكتر من أي حاجة في الدنيا ❤️`;

let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

/* ورود */
function createPetal() {
    let petal = document.createElement("div");
    petal.classList.add("petal");
    petal.innerHTML = "💖";
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (2 + Math.random() * 3) + "s";
    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 5000);
}