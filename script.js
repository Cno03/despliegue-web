
const formulario = document.getElementById("formulario");
const campoTarea = document.getElementById("tarea");
const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");
const titulo = document.getElementById("titulo");
const botonGuardar = document.getElementById("guardar");

let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let idEditar = null;

function mostrarTareas() {
    lista.innerHTML = "";

    tareas.forEach(function(tarea) {
        lista.innerHTML += `
            <tr>
                <td>${tarea.id}</td>
                <td>${tarea.nombre}</td>
                <td>${tarea.fecha}</td>
                <td>
                    <button class="editar" onclick="editarTarea(${tarea.id})">
                        Editar
                    </button>

                    <button class="eliminar" onclick="eliminarTarea(${tarea.id})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    mensaje.style.display = tareas.length === 0 ? "block" : "none";
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nombre = campoTarea.value.trim();

    if (nombre === "") return;

    if (idEditar === null) {
        tareas.push({
            id: tareas.length ? Math.max(...tareas.map(t => t.id)) + 1 : 1,
            nombre: nombre,
            fecha: new Date().toLocaleDateString("es-MX")
        });
    } else {
        const tarea = tareas.find(t => t.id === idEditar);
        tarea.nombre = nombre;

        idEditar = null;
        titulo.textContent = "Agregar tarea";
        botonGuardar.textContent = "Agregar";
    }

    localStorage.setItem("tareas", JSON.stringify(tareas));

    mostrarTareas();
    formulario.reset();
});

function editarTarea(id) {
    const tarea = tareas.find(t => t.id === id);

    campoTarea.value = tarea.nombre;
    idEditar = id;

    titulo.textContent = "Editar tarea";
    botonGuardar.textContent = "Guardar cambios";
}

function eliminarTarea(id) {
    if (confirm("¿Deseas eliminar esta tarea?")) {
        tareas = tareas.filter(t => t.id !== id);

        localStorage.setItem("tareas", JSON.stringify(tareas));

        mostrarTareas();
    }
}

mostrarTareas();
