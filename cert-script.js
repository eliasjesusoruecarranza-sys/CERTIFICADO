// Referencias de los inputs
const inputNombre = document.getElementById("inputNombre");
const inputCurso = document.getElementById("inputCurso");
const inputFecha = document.getElementById("inputFecha");

// Referencias del Certificado
const certNombre = document.getElementById("certNombre");
const certCurso = document.getElementById("certCurso");
const certFecha = document.getElementById("certFecha");

// Escuchar cambios en tiempo real
inputNombre.addEventListener("input", () => {
    certNombre.innerText = inputNombre.value || "NOMBRE DEL GRADUADO";
});

inputCurso.addEventListener("input", () => {
    certCurso.innerText = inputCurso.value || "NOMBRE DEL CURSO";
});

inputFecha.addEventListener("change", () => {
    // Formatear fecha opcionalmente
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    const fechaFormateada = new Date(inputFecha.value).toLocaleDateString('es-ES', opciones);
    certFecha.innerText = inputFecha.value ? fechaFormateada : "FECHA";
});