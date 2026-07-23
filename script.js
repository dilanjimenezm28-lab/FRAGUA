//===========================
// FRAGUA BURGER HOUSE
//===========================

// Botón para volver arriba
const topBtn = document.getElementById("top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){
        topBtn.style.display = "flex";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});


//===========================
// Animación al hacer scroll
//===========================

const cards = document.querySelectorAll(".card");

const mostrarCards = () =>{

    const trigger = window.innerHeight * 0.85;

    cards.forEach(card=>{

        const top = card.getBoundingClientRect().top;

        if(top < trigger){

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll", mostrarCards);
mostrarCards();


//===========================
// Navbar cambia al bajar
//===========================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.background="#000";
        header.style.boxShadow="0 5px 25px rgba(247,181,0,.3)";

    }else{

        header.style.background="rgba(0,0,0,.92)";
        header.style.boxShadow="none";

    }

});


//===========================
// Efecto de escritura
//===========================

const titulo = document.querySelector(".hero h1");

const texto = titulo.innerText;

titulo.innerHTML = "";

let i = 0;

function escribir(){

    if(i < texto.length){

        titulo.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribir,70);

    }

}

escribir();


//===========================
// Aparición suave de secciones
//===========================

const secciones = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{
    threshold:0.2
});

secciones.forEach(sec=>{

    observer.observe(sec);

});


//===========================
// Hover dinámico tarjetas
//===========================

cards.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(247,181,0,.18),
        #111 70%)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background="#111";

    });

});


//===========================
// Año automático footer
//===========================

const footer = document.querySelector("footer");

footer.innerHTML +=

`<p style="margin-top:15px;font-size:14px;color:#aaa;">
© ${new Date().getFullYear()} Fragua Burger House - Todos los derechos reservados.
</p>`;