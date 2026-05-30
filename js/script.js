/* ========================= */
/* ELEMENTOS */
/* ========================= */

const btnEntrar =
document.getElementById("btnEntrar");

const btnCarta =
document.getElementById("btnCarta");

const volverInicio =
document.getElementById("volverInicio");

const btnMusica =
document.getElementById("btnMusica");

const btnTeAmo =
document.getElementById("btnTeAmo");

const musica =
document.getElementById("musica");

const inicio =
document.getElementById("inicio");

const galeria =
document.getElementById("galeria");

const carta =
document.getElementById("carta");

const fraseDinamica =
document.getElementById("fraseDinamica");

const mensajeFinal =
document.getElementById("mensajeFinal");

const textoCarta =
document.getElementById("textoCarta");

const luzCursor =
document.getElementById("luzCursor");

/* ========================= */
/* FOTOS */
/* ========================= */

const fotos = [

    "amor1.jpeg",
    "amor2.jpeg",
    "amor3.jpeg",
    "amor4.jpeg",
    "amor5.jpeg",
    "amor6.jpeg",
    "amor7.jpeg",
    "amor8.jpeg",
    "amor9.jpeg",
    "amor10.jpeg",
    "amor11.jpeg",
    "amor12.jpeg"
];

/* ========================= */
/* MENSAJES */
/* ========================= */

const mensajes = [

    "Tu sonrisa ilumina cualquier lugar ❤️",
    "Cada niño tiene suerte de aprender contigo 🌷",
    "Eres una maestra extraordinaria ✨",
    "Tu paciencia es admirable 💕",
    "Gracias por existir ❤️",
    "Tu dedicación inspira 🌹",
    "Tu amor transforma vidas 💖",
    "Siempre das lo mejor de ti ✨",
    "Eres única ❤️",
    "Tu vocación es admirable 🌷",
    "Estoy orgulloso de ti 💕",
    "La mejor maestra del mundo ❤️"
];

const frasesRomanticas = [

    "Eres tan hermosa como un atardecer 🌅",
    "Tu vocación ilumina vidas ✨",
    "Los niños tienen suerte de tenerte 🌷",
    "Admiro la pasión que pones en todo 💕",
    "Gracias por existir ❤️",
    "Tu sonrisa alegra mis días ☀️",
    "Cada día estoy más orgulloso de ti 💖",
    "Eres mi persona favorita 🌸",
    "Tu corazón es tan bonito como tu sonrisa 🌷",
    "Siempre encuentras la manera de inspirar ✨"
];

/* ========================= */
/* CARTA */
/* ========================= */

const cartaTexto = `

Mi amor ❤️

Hoy quiero recordarte lo orgulloso que estoy de ti.

Cada día demuestras una paciencia, dedicación y amor
que muy pocas personas poseen.

Ver cómo enseñas, ayudas y acompañas a cada niño
me hace admirarte aún más.

Tu vocación no solo educa,
también inspira.

Gracias por ser una mujer maravillosa,
una maestra increíble
y la persona que ilumina mis días.

Nunca olvides lo valiosa que eres.

Te amo muchísimo ❤️

`;

/* ========================= */
/* GALERÍA */
/* ========================= */

let indice = 0;

function mostrarFotos(){

    const foto1 =
    document.getElementById("foto1");

    const foto2 =
    document.getElementById("foto2");

    const foto3 =
    document.getElementById("foto3");

    foto1.src =
    `img/${fotos[indice % fotos.length]}`;

    foto2.src =
    `img/${fotos[(indice+1)%fotos.length]}`;

    foto3.src =
    `img/${fotos[(indice+2)%fotos.length]}`;

    document.getElementById("texto1")
    .textContent =
    mensajes[indice % mensajes.length];

    document.getElementById("texto2")
    .textContent =
    mensajes[(indice+1)%mensajes.length];

    document.getElementById("texto3")
    .textContent =
    mensajes[(indice+2)%mensajes.length];

    indice++;
}

mostrarFotos();

setInterval(
    mostrarFotos,
    5000
);

/* ========================= */
/* FRASES */
/* ========================= */

let fraseActual = 0;

function cambiarFrase(){

    fraseDinamica.style.opacity = 0;

    setTimeout(()=>{

        fraseDinamica.textContent =
        frasesRomanticas[fraseActual];

        fraseDinamica.style.opacity = 1;

        fraseActual++;

        if(
            fraseActual >=
            frasesRomanticas.length
        ){
            fraseActual = 0;
        }

    },500);
}

setInterval(
    cambiarFrase,
    4000
);

/* ========================= */
/* NAVEGACIÓN */
/* ========================= */

btnEntrar.onclick = ()=>{

    musica.play();

    inicio.classList.remove("activa");

    galeria.classList.add("activa");
};

btnCarta.onclick = ()=>{

    galeria.classList.remove("activa");

    carta.classList.add("activa");

    lluviaFlores();

    escribirCarta();
};

volverInicio.onclick = ()=>{

    carta.classList.remove("activa");

    inicio.classList.add("activa");
};

/* ========================= */
/* MÚSICA */
/* ========================= */

btnMusica.onclick = ()=>{

    if(musica.paused){

        musica.play();

        btnMusica.innerHTML = "🔊";

    }else{

        musica.pause();

        btnMusica.innerHTML = "🔇";
    }
};

/* ========================= */
/* MAQUINA ESCRIBIR */
/* ========================= */

function escribirCarta(){

    textoCarta.innerHTML = "";

    let i = 0;

    function escribir(){

        if(i < cartaTexto.length){

            textoCarta.innerHTML +=
            cartaTexto.charAt(i);

            i++;

            setTimeout(
                escribir,
                35
            );
        }
    }

    escribir();
}

/* ========================= */
/* CORAZONES */
/* ========================= */

const elementos = [

    "❤️",
    "💕",
    "💖",
    "🌷",
    "🌹",
    "🤍",
    "🌸",
    "✨"
];

function crearElemento(){

    const item =
    document.createElement("div");

    item.className =
    "corazon";

    item.innerHTML =
    elementos[
        Math.floor(
            Math.random() *
            elementos.length
        )
    ];

    item.style.left =
    Math.random()*100+"vw";

    item.style.fontSize =
    (15+Math.random()*25)+"px";

    item.style.animationDuration =
    (8+Math.random()*8)+"s";

    document.body.appendChild(item);

    setTimeout(()=>{

        item.remove();

    },16000);
}

setInterval(
    crearElemento,
    350
);

/* ========================= */
/* BRILLOS */
/* ========================= */

function crearBrillo(){

    const brillo =
    document.createElement("div");

    brillo.innerHTML = "✨";

    brillo.style.position =
    "absolute";

    brillo.style.left =
    Math.random()*100+"vw";

    brillo.style.top =
    Math.random()*100+"vh";

    brillo.style.pointerEvents =
    "none";

    document.body.appendChild(brillo);

    setTimeout(()=>{

        brillo.remove();

    },3000);
}

setInterval(
    crearBrillo,
    1200
);

/* ========================= */
/* FLORES */
/* ========================= */

function lluviaFlores(){

    const flores = [

        "🌷",
        "🌹",
        "🤍",
        "🌸"
    ];

    for(let i=0;i<60;i++){

        setTimeout(()=>{

            const flor =
            document.createElement("div");

            flor.className =
            "rosa";

            flor.innerHTML =
            flores[
                Math.floor(
                Math.random()*
                flores.length
                )
            ];

            flor.style.left =
            Math.random()*100+"vw";

            flor.style.fontSize =
            (20+Math.random()*20)
            +"px";

            document.body.appendChild(flor);

            setTimeout(()=>{

                flor.remove();

            },6000);

        },i*120);

    }
}

/* ========================= */
/* LUZ */
/* ========================= */

document.addEventListener(
    "pointermove",
    e=>{

        luzCursor.style.left =
        e.clientX+"px";

        luzCursor.style.top =
        e.clientY+"px";
    }
);

/* ========================= */
/* ARRASTRAR FOTOS */
/* ========================= */

const tarjetas =
document.querySelectorAll(
".foto-card"
);

tarjetas.forEach(tarjeta=>{

    let mover = false;

    let offsetX = 0;
    let offsetY = 0;

    tarjeta.addEventListener(
    "pointerdown",
    e=>{

        mover = true;

        offsetX =
        e.clientX -
        tarjeta.offsetLeft;

        offsetY =
        e.clientY -
        tarjeta.offsetTop;

        tarjeta.style.zIndex =
        "999";
    });

    document.addEventListener(
    "pointermove",
    e=>{

        if(!mover) return;

        tarjeta.style.left =
        (e.clientX-offsetX)
        +"px";

        tarjeta.style.top =
        (e.clientY-offsetY)
        +"px";
    });

    document.addEventListener(
    "pointerup",
    ()=>{

        mover = false;
    });
});

/* ========================= */
/* TE AMO */
/* ========================= */

btnTeAmo.onclick = ()=>{

    explosionAmor();

    mensajeFinal.style.display =
    "flex";
};

/* ========================= */
/* CONFETI */
/* ========================= */

function explosionAmor(){

    const emojis = [

        "❤️",
        "💕",
        "💖",
        "🌷",
        "🌹",
        "✨",
        "🌸"
    ];

    for(let i=0;i<120;i++){

        const item =
        document.createElement("div");

        item.className =
        "confeti";

        item.innerHTML =
        emojis[
            Math.floor(
            Math.random()*
            emojis.length
            )
        ];

        item.style.left =
        "50vw";

        item.style.top =
        "50vh";

        item.style.setProperty(
            "--x",
            (Math.random()*1200-600)
            +"px"
        );

        item.style.setProperty(
            "--y",
            (Math.random()*1200-600)
            +"px"
        );

        document.body.appendChild(
            item
        );

        setTimeout(()=>{

            item.remove();

        },2000);
    }
}

/* ========================= */
/* ENTRADA */
/* ========================= */

window.addEventListener(
"load",
()=>{

    document.body.style.opacity =
    "0";

    setTimeout(()=>{

        document.body.style.transition =
        "opacity 1.5s ease";

        document.body.style.opacity =
        "1";

    },100);
});