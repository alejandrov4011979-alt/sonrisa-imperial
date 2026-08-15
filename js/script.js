document.getElementById("year").textContent = new Date().getFullYear();

const WHATSAPP_NUMBER = "520000000000"; // TODO: reemplazar con el número real (sin '+', con código de país)

const form = document.getElementById("booking-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const fecha = document.getElementById("fecha").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  if (!nombre || !telefono) {
    note.textContent = "Por favor completa tu nombre y teléfono.";
    note.style.color = "#b3261e";
    return;
  }

  const lines = [
    "Hola, quiero agendar una cita en Sonrisa Imperial.",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono}`,
  ];
  if (fecha) lines.push(`Fecha preferida: ${fecha}`);
  if (mensaje) lines.push(`Mensaje: ${mensaje}`);

  const text = encodeURIComponent(lines.join("\n"));
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

  note.style.color = "";
  note.textContent = "Redirigiendo a WhatsApp para confirmar tu cita...";

  window.open(url, "_blank", "noopener");
  form.reset();
});
