// Espera a que toda la página HTML cargue antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {

    // ! ================================ BUSCADOR DEL CATÁLOGO================================
    
    // Capturamos el input del buscador
    const buscador = document.getElementById("buscador");

    // Capturamos el mensaje de "sin resultados"
    const mensajeSinResultados = document.getElementById("sin-resultados");

    // Capturamos todas las tarjetas de plantas (cada producto del catálogo)
    const plantas = document.querySelectorAll(".tarjeta-planta");

    // Verificamos que el buscador exista (porque solo está en catálogo.html)
    if (buscador) {
        buscador.addEventListener("keyup", (e) => {

            // Texto que el usuario escribe en el buscador
            const texto = e.target.value.toLowerCase();

            // Contador para saber cuántos resultados encontramos
            let encontrados = 0;

            // Recorremos cada tarjeta del catálogo
            plantas.forEach(planta => {

                // Obtenemos el nombre de la planta dentro del h5 (card-title)
                const nombre = planta.querySelector(".card-title").textContent.toLowerCase();

                // Si el texto buscado está dentro del nombre
                if (nombre.includes(texto)) {
                    planta.style.display = "block"; // mostramos la tarjeta
                    encontrados++;
                } else {
                    planta.style.display = "none"; // ocultamos la tarjeta
                }
            });

            // Mostrar mensaje si no se encontró ninguna planta
            if (encontrados === 0 && texto !== "") {
                mensajeSinResultados.classList.remove("d-none");
            } else {
                mensajeSinResultados.classList.add("d-none");
            }
        });
    }

    // ! ================================ MENSAJE AUTOMÁTICO DE WHATSAPP================================
     
    // Número de WhatsApp al que se enviará el mensaje
    const numeroWhatsapp = "593979084293";

    // Capturamos todos los botones de WhatsApp del catálogo
    const botonesWhatsapp = document.querySelectorAll(".btn-whatsapp");

    // Recorremos cada botón
    botonesWhatsapp.forEach(boton => {

        boton.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que el link se abra sin mensaje

            // Capturamos los datos guardados en el botón
            const nombrePlanta = boton.dataset.nombre;
            const precioPlanta = boton.dataset.precio;

            // Creamos el mensaje automático
            const mensaje = `Hola  Quiero comprar la ${nombrePlanta} (${precioPlanta}). ¿Está disponible?`;

            // Convertimos el mensaje a formato URL válido
            const mensajeCodificado = encodeURIComponent(mensaje);

            // Armamos el link final de WhatsApp con mensaje incluido
            const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${mensajeCodificado}`;

            // Abrimos WhatsApp en otra pestaña
            window.open(urlWhatsapp, "_blank");
        });

    });

});