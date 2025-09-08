// authentication-docente-alumno.js
document.addEventListener('DOMContentLoaded', () => {
  const roleOptions = document.querySelectorAll('input[name="role"]');
  const roleLabels  = document.querySelectorAll('.role-option');

  roleOptions.forEach(opt => {
    opt.addEventListener('change', () => {
      // Estilos
      roleLabels.forEach(lbl => {
        lbl.classList.toggle('active', lbl.querySelector('input').value === opt.value);
      });
    });
  });
});
