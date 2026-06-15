// Learn More Button

document
.getElementById("learnBtn")
.addEventListener("click",()=>{

    document
    .getElementById("about")
    .scrollIntoView({
        behavior:"smooth"
    });

});

// Animated Counters

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

    const updateCounter = ()=>{

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment =
        target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(
                current + increment
            );

            setTimeout(
                updateCounter,
                20
            );

        }else{

            counter.innerText =
            target;

        }
    };

    updateCounter();

});

// Dashboard Random Data

function updateStats(){

    document.getElementById("bp")
    .textContent =
    `${Math.floor(Math.random()*20+110)}
    /
    ${Math.floor(Math.random()*15+70)}`;

    document.getElementById("heart")
    .textContent =
    `${Math.floor(Math.random()*20+65)}
    BPM`;

    document.getElementById("sugar")
    .textContent =
    `${Math.floor(Math.random()*40+80)}
    mg/dL`;

    document.getElementById("weight")
    .textContent =
    `${Math.floor(Math.random()*15+55)}
    kg`;

}

// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit",
function(e){

    e.preventDefault();

    alert(
    "Thank you! Your message has been sent."
    );

    this.reset();

});

// Dark Mode

document
.getElementById("darkModeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle(
        "dark-mode"
    );

});