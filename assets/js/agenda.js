
function showForm() {
    const form = document.getElementById("form");
    form.style.display = form.style.display === "none" ? "block" : "none";
}


let editandoId = null;


const contactosIniciales = [
    { id: 1, nombre: "Rodrigo Pérez", email: "rodrigo@gmail.com", telefono: "5421-5412", favorito: false },
    { id: 2, nombre: "Ana López", email: "ana.lopez@gmail.com", telefono: "5555-1234", favorito: false },
    { id: 3, nombre: "Carlos Gómez", email: "carlos.gomez@gmail.com", telefono: "4444-9876", favorito: false },
    { id: 4, nombre: "María Fernández", email: "maria.fernandez@gmail.com", telefono: "3333-4567", favorito: false }
];

if (!localStorage.getItem("contactos") || obtenerContactos().length === 0) {
    localStorage.setItem("contactos", JSON.stringify(contactosIniciales));
}

function obtenerContactos() {
    return JSON.parse(localStorage.getItem("contactos")) || [];
}

function guardarContactos(contactos) {
    localStorage.setItem("contactos", JSON.stringify(contactos));
}

function agregar() {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const btn = document.getElementById("btnAgregar");

    if (!nombre || !email || !telefono) {
        alert("Completa todos los campos");
        return;
    }

    let contactos = obtenerContactos();

    if (editandoId !== null) {
        contactos = contactos.map(c =>
            c.id === editandoId ? { ...c, nombre, email, telefono } : c
        );
        editandoId = null;
        btn.textContent = "Agregar";
    } else {
        contactos.push({
            id: Date.now(),
            nombre,
            email,
            telefono,
            favorito: false
        });
    }

    guardarContactos(contactos);
    limpiarFormulario();
    renderTabla();
}

function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("form").style.display = "none";
}

function editar(id) {
    const contacto = obtenerContactos().find(c => c.id === Number(id));
    if (!contacto) return;

    document.getElementById("nombre").value = contacto.nombre;
    document.getElementById("email").value = contacto.email;
    document.getElementById("telefono").value = contacto.telefono;

    editandoId = contacto.id;
    document.getElementById("btnAgregar").textContent = "Guardar cambios";
    document.getElementById("form").style.display = "block";
}

function eliminar(id) {
    const contactos = obtenerContactos().filter(c => c.id !== Number(id));
    guardarContactos(contactos);
    renderTabla();
}

function toggleFavorito(id) {
    const contactos = obtenerContactos();
    const contacto = contactos.find(c => c.id === Number(id));
    if (!contacto) return;

    contacto.favorito = !contacto.favorito;
    guardarContactos(contactos);

    if (!document.body.classList.contains("favorito")) {
        window.location.href = "favorito.html";
        return;
    }
    renderTabla();
}
function renderTabla() {
    const tbody = document.querySelector("#tablaContactos tbody");
    if (!tbody) return;

    const esFavoritos = document.body.classList.contains("favoritos");

    const contactos = obtenerContactos().filter(c => esFavoritos ? c.favorito : !c.favorito);

    tbody.innerHTML = "";

    if (contactos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="4" class="text-center">
                    ${esFavoritos ? "No hay contactos favoritos ⭐" : "No hay contactos disponibles"}
                </td>
            </tr>
        `;
        return;
    }

    contactos.forEach(c => {
        tbody.innerHTML += `
            <tr>
                <td>${c.nombre}</td>
                <td>${c.email}</td>
                <td>${c.telefono}</td>
                <td>
                    <button onclick="editar(${c.id})">Editar</button>
                    <button onclick="eliminar(${c.id})">Eliminar</button>
                    ${
                        esFavoritos
                            ? `<button onclick="toggleFavorito(${c.id})">Quitar</button>`
                            : `<button onclick="toggleFavorito(${c.id})">⭐</button>`
                    }
                </td>
            </tr>
        `;
    });
}

renderTabla();
