// authentication-simple.js
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const role     = document.querySelector('input[name="role"]:checked').value;
  const email    = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  const validUsers = {
    student: { email: 'alumnoiedu@untels.edu.pe',   password: '123456' },
    teacher: { email: 'profesoriedu@untels.edu.pe', password: '456789' }
  };

  // Validación
  if (validUsers[role] && email === validUsers[role].email && password === validUsers[role].password) {
    // Autenticación OK
    sessionStorage.setItem('authenticated', 'true');
    sessionStorage.setItem('userRole', role);
    sessionStorage.setItem('userEmail', email);

    // Redirección condicional
    if (role === 'teacher') {
      window.location.href = 'profesor-index.html';
    } else {
      window.location.href = 'alumno-index.html';
    }
  } else {
    alert('Credenciales incorrectas');
  }
});
