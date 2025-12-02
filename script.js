document.addEventListener("DOMContentLoaded", () => {
    
    // Seleccionamos todas las columnas del tablero
    const columnas = document.querySelectorAll(".columna");

    // Recorremos cada columna para prepararla
    columnas.forEach(columna => {
        
        // CREACIÓN DEL BOTÓN "AÑADIR" (Al final de cada columna)
        const botonAnadir = document.createElement("button");
        botonAnadir.textContent = "Añadir tarjeta";
        botonAnadir.className = "agregar"; 
        columna.appendChild(botonAnadir);

        // EVENTO: AL HACER CLIC EN AÑADIR
        botonAnadir.addEventListener("click", () => {
            // Ocultamos el botón de añadir temporalmente
            botonAnadir.style.display = "none";

            //  Creación del Formulario 
            const contenedorForm = document.createElement("div");
            contenedorForm.className = "formulario-simple"; 

            const inputTexto = document.createElement("textarea");
            inputTexto.placeholder = "Puedes escribir aquí";
            
            const divBotones = document.createElement("div");
            
            const btnGuardar = document.createElement("button");
            btnGuardar.textContent = "Guardar";
            btnGuardar.style.marginRight = "5px";

            const btnCancelar = document.createElement("button");
            btnCancelar.textContent = "Cancelar";

            // Montamos el formulario
            divBotones.appendChild(btnGuardar);
            divBotones.appendChild(btnCancelar);
            contenedorForm.appendChild(inputTexto);
            contenedorForm.appendChild(divBotones);

            // Lo insertamos antes del botón (que ahora está oculto)
            columna.insertBefore(contenedorForm, botonAnadir);

            // Lógica de los botones del formulario
            
            // CANCELAR
            btnCancelar.addEventListener("click", () => {
                contenedorForm.remove(); // Borramos formulario
                botonAnadir.style.display = "block"; // Vuelve el botón 
            });

            // GUARDAR
            btnGuardar.addEventListener("click", () => {
                const texto = inputTexto.value;
                if (texto.trim() !== "") {
                    // Llamamos a la función que crea la tarjeta visualmente
                    crearTarjeta(texto, columna, botonAnadir);
                    contenedorForm.remove();
                    botonAnadir.style.display = "block";
                }
            });
        });

        // 3. LÓGICA DRAG & DROP EN LA COLUMNA 
        columna.addEventListener("dragover", (evento) => {
            evento.preventDefault(); // Obligatorio para permitir soltar

            // Buscamos la tarjeta que estamos moviendo (gracias a la clase .dragging)
            const tarjetaArrastrada = document.querySelector(".dragging");
            const alturaRaton = evento.clientY;

            // Usamos la función matemática para saber dónde soltar
            const elementoDeAbajo = calcularPosicionSoltar(columna, alturaRaton);

            if (elementoDeAbajo == null) {
                // Si no hay nada debajo, ponemos antes del botón "Añadir"
                columna.insertBefore(tarjetaArrastrada, botonAnadir);
            } else {
                // Si hay algo, lo ponemos antes de ese elemento
                columna.insertBefore(tarjetaArrastrada, elementoDeAbajo);
            }
        });
    });

    // FUNCIONES AUXILIARES 

    function crearTarjeta(texto, columnaPadre, referencia) {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta"; 
        tarjeta.draggable = true;      
        tarjeta.textContent = texto;

        // Botón simple de eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "X";
        btnEliminar.className = "eliminar";
        btnEliminar.style.float = "right";
        
        btnEliminar.addEventListener("click", () => {
            tarjeta.remove();
        });

        tarjeta.appendChild(btnEliminar);

        // Eventos de arrastre 
        tarjeta.addEventListener("dragstart", () => {
            tarjeta.classList.add("dragging"); // Añade clase visual
        });

        tarjeta.addEventListener("dragend", () => {
            tarjeta.classList.remove("dragging"); // Quita clase visual
        });

        // Insertamos la tarjeta finalizada en la columna
        columnaPadre.insertBefore(tarjeta, referencia);
    }

     
    // Esta función busca qué tarjeta está justo debajo del ratón
    function calcularPosicionSoltar(columna, y) {
        // Cogemos todas las tarjetas que no se están moviendo
        const tarjetas = columna.querySelectorAll(".tarjeta:not(.dragging)");
        
        let tarjetaMasCercana = null;
        let distanciaMasCorta = Number.NEGATIVE_INFINITY;

        for (let i = 0; i < tarjetas.length; i++) {
            const tarjeta = tarjetas[i];
            const caja = tarjeta.getBoundingClientRect();
            
            // FÓRMULA: Top + mitad de la altura = Centro vertical
            const centro = caja.top + caja.height / 2;
            const distancia = y - centro;

            // Buscamos el offset negativo más pequeño (el más cercano por arriba)
            if (distancia < 0 && distancia > distanciaMasCorta) {
                distanciaMasCorta = distancia;
                tarjetaMasCercana = tarjeta;
            }
        }
        
        return tarjetaMasCercana;
    }
});
