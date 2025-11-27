// ======================
// DATASET
// ======================
const stars = [
  { name: 'Astra Prime', type: 'Blue Giant', position: 'X:23 Y:10' },
  { name: 'Eclipse-9', type: 'Red Dwarf', position: 'X:10 Y:45' },
  { name: 'Nova Arc', type: 'Pulsar', position: 'X:74 Y:11' },
  { name: 'Lumenis', type: 'Binary Star', position: 'X:91 Y:04' },
  { name: 'Valkyra', type: 'Neutron Star', position: 'X:44 Y:87' },
];

// Buttons
const nextBtn = document.getElementById('nextBtn');
const discoverBtn = document.getElementById('discoverBtn');
const resetBtn = document.getElementById('resetBtn');

// Containers
const cardContainer = document.getElementById('cardContainer');
const countTxt = document.getElementById('countTxt');
const totalTxt = document.getElementById('totalTxt');

// COUNTER
let starCount = 0;

countTxt.textContent = starCount; 
totalTxt.textContent = stars.length;


// ======================
// GLOBAL GENERATOR INSTANCE
// ======================
let gen = starGenerator(stars);

// ======================
// EMPTY MESSAGE
// ======================
function showEmpty() {
    cardContainer.innerHTML = "";
    const wrap = document.createElement("div");  
    wrap.innerHTML = `
        <header class="text-7xl justify-center flex items-center mb-5">
            <p class="animate-pulse bg-linear-to-r/oklch bg-clip-text text-transparent from-[#0FF] to-[#0FF]">✨</p>
        </header>
        <p class="empty-massage text-xl text-slate-500 text-center">
            No stars discovered yet. Begin your journey...
        </p>
    `;
    cardContainer.appendChild(wrap);
}

function checkEmpty() {
    if (cardContainer.children.length === 0 && cardContainer.classList.contains('md:grid-cols-2') && cardContainer.classList.contains('xl:grid-cols-3')) {
        cardContainer.classList.remove('md:grid-cols-2' , 'xl:grid-cols-3');
        showEmpty(); 
    }
}

// initial
checkEmpty();

// ======================
// GENERATOR
// ======================
function* starGenerator(list) {
    for (const star of list) {
        yield {
            name: star.name,
            type: star.type,
            position: star.position,
            discovered: new Date().toLocaleTimeString()
        };
    }
}

// ======================
// GENERATE CARD
// ======================
function generateCard(star) {
    const div = document.createElement("div");
    div.className = "card-star p-5 bg-[#0A0114] rounded-xl";

    div.innerHTML = `
        <header class="flex flex-col items-center mb-5">
            <i class="fa-solid animate-pulse fa-star text-7xl"></i>
            <h1 class="text-2xl text-slate-100 font-bold">${star.name}</h1>
        </header>
        <div class="text-center">
            <p class="star-type mb-1.5">${star.type}</p>
            <p class="text-slate-400 mb-5">${star.position}</p>
            <p class="text-slate-500">${star.discovered}</p>
        </div>
    `;

    // Append
    cardContainer.appendChild(div);

    // Correct scoped selectors
    const icon = div.querySelector(".fa-star");
    const typeTxt = div.querySelector(".star-type");

    // STYLE SWITCH
    switch (star.type) {
        case "Blue Giant":
            div.classList.add("ring-2", "ring-blue-600");
            icon.classList.add("text-blue-600");
            typeTxt.classList.add("text-blue-600");
            break;
        case "Red Dwarf":
            div.classList.add("ring-2", "ring-red-600");
            icon.classList.add("text-red-600");
            typeTxt.classList.add("text-red-600");
            break;
        case "Pulsar":
            div.classList.add("ring-2", "ring-purple-400");
            icon.classList.add("text-purple-600");
            typeTxt.classList.add("text-purple-600");
            break;
        case "Binary Star":
            div.classList.add("ring-2", "ring-cyan-300");
            icon.classList.add("text-cyan-300");
            typeTxt.classList.add("text-cyan-300");
            break;
        case "Neutron Star":
            div.classList.add("ring-2", "ring-yellow-300");
            icon.classList.add("text-yellow-300");
            typeTxt.classList.add("text-yellow-300");
            break;
    }
}

// ======================
// BUTTON FUNCTION
// ======================
nextBtn.addEventListener("click", () => {
    const nextStar = gen.next();

    if (nextStar.done) return;

    if (cardContainer.querySelector(".empty-massage"))
        cardContainer.innerHTML = ""; 

    cardContainer.classList.add('md:grid-cols-2', 'xl:grid-cols-3'); 

    generateCard(nextStar.value);

    starCount++;
    countTxt.textContent = starCount;

    // Notififation 
    Swal.fire({
        theme : `dark`, 
        position : `bottom-center`,
        icon : `info`, 
        title :  `Discovered New Star`, 
        showConfirmButton : false, 
        timer : 1000, 
        showClass : {
            popup: `
                animate__animated
                animate__fadeInUp
                animate__faster
             `
        }
    })
});

discoverBtn.addEventListener("click", () => {
    const nextStar = gen.next(); 
  
    if(nextStar.done) return ;
 
    if (cardContainer.querySelector(".empty-massage"))
        cardContainer.innerHTML = "";

    cardContainer.classList.add('md:grid-cols-2', 'xl:grid-cols-3'); 

    for (const star of gen) {
        generateCard(star);
        starCount++;
    }

    countTxt.textContent = starCount;

    // Notification
    Swal.fire({
       theme : `dark`, 
       position : `bottom-center`,
       icon : `info`, 
       title :  `Discovered All Star`, 
       showConfirmButton : false, 
       timer : 1000, 
       showClass : {
           popup: `
               animate__animated
               animate__fadeInUp
               animate__faster
            `
        }
    })
});

resetBtn.addEventListener("click", () => {
    cardContainer.innerHTML = "";
    starCount = 0;
    countTxt.textContent = starCount;
    gen = starGenerator(stars);
    checkEmpty();

    // Notification
    Swal.fire({
       theme : `dark`, 
       position : `bottom-center`,
       icon : `info`, 
       title :  `Reset Galaxy`, 
       showConfirmButton : false, 
       timer : 1000, 
       showClass : {
           popup: `
               animate__animated
               animate__fadeInUp
               animate__faster
            `
        }
    })
});
