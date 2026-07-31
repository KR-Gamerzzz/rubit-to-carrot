// ==========================
// LOVE WITHOUT PRESSURE
// PART 1
// ==========================

let currentPage = 1;

const totalPages = 5;

const music = document.getElementById("bgMusic");

let musicStarted = false;



// ==========================
// NEXT PAGE
// ==========================

function nextPage(){

    // Start music only once

    if(!musicStarted){

        music.volume = 0;

        music.play().catch(()=>{});

        fadeMusicIn();

        musicStarted = true;

    }


    // Last page check

    if(currentPage >= totalPages){

        return;

    }


    const current = document.getElementById(
        "page" + currentPage
    );



    const next = document.getElementById(
        "page" + (currentPage + 1)
    );



    current.classList.remove("active");


    setTimeout(()=>{

        next.classList.add("active");

    },350);



    currentPage++;

}



// ==========================
// MUSIC FADE IN
// ==========================

function fadeMusicIn(){

    let volume = 0;

    const interval = setInterval(()=>{

        volume += 0.05;

        if(volume >= 1){

            volume = 1;

            clearInterval(interval);

        }

        music.volume = volume;

    },200);

}
// ==========================
// EXIT STORY
// ==========================

function exitStory(){

    const lastPage = document.getElementById("page5");

    const finalPage = document.getElementById("final");

    lastPage.classList.remove("active");

    setTimeout(()=>{

        finalPage.classList.add("active");

    },500);


    fadeMusicOut();


    // Hidden Bunny after 10 sec

    setTimeout(()=>{

        const bunny = document.getElementById("hiddenRabbit");

        bunny.style.display="block";

    },10000);

}



// ==========================
// MUSIC FADE OUT
// ==========================

function fadeMusicOut(){

    let volume = music.volume;

    const interval = setInterval(()=>{

        volume -= 0.05;

        if(volume<=0){

            volume=0;

            music.pause();

            clearInterval(interval);

        }

        music.volume=volume;

    },200);

}



// ==========================
// HIDDEN BUNNY
// ==========================

const bunny = document.getElementById("hiddenRabbit");

if(bunny){

    bunny.addEventListener("click",()=>{

        alert("🐰 Hehe... thank you for staying a little longer. I hope this story made you smile. 💛");

    });

}
// ==========================
// LOVE WITHOUT PRESSURE
// PART 3
// Final Polish
// ==========================


// Goodbye rabbit animation

window.addEventListener("load",()=>{

    const rabbit=document.querySelector(".goodbye-rabbit");

    if(rabbit){

        rabbit.style.transform="translateX(-120px)";

    }

});




// Hidden Bunny Animation

const hiddenRabbit=document.getElementById("hiddenRabbit");

if(hiddenRabbit){

    hiddenRabbit.style.opacity="0";

    hiddenRabbit.style.transition="all .8s ease";

}




// Show Bunny

function showHiddenRabbit(){

    if(!hiddenRabbit) return;

    hiddenRabbit.style.display="block";

    setTimeout(()=>{

        hiddenRabbit.style.opacity="1";

    },50);

}




// Replace timeout from exitStory()

// (Call this instead of directly displaying bunny)


// If user clicks bunny

if(hiddenRabbit){

    hiddenRabbit.onclick=function(){

        hiddenRabbit.innerHTML=`

        <img src="assets/sit.gif" width="90">

        <p>

        Hehe... 💛

        <br><br>

        Thank you for staying

        a little longer.

        <br><br>

        I hope this little story

        made you smile.

        🌻

        </p>

        `;

    };

}




// Small Button Pop Effect

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="scale(1.05)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="scale(1)";

    });

});