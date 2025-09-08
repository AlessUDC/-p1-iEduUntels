// protect-simple.js  (tanto en alumno-index.html como en profesor-index.html)
document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('authenticated') !== 'true') {
    window.location.href = 'login.html';
    return;
  }

  const userRole = sessionStorage.getItem('userRole');
  console.log('Usuario autenticado como:', userRole);

  // Opcional: podrías, por ejemplo, ocultar el botón de "Administrar alumnos"
  // si el rol es 'student', etc.
});

document.getElementById('logout-btn').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'login.html';
});
