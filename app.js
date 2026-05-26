// Función callback para manejar la respuesta de Google
function handleCredentialResponse(response) {
    console.log("Credential recibido de Google");
    
    // Ocultar mensaje de error previo si existe
    const errorMessage = document.getElementById('error-message');
    if (errorMessage) {
        errorMessage.classList.add('hidden');
    }
    
    // Preparar el payload para enviar al backend
    const payload = {
        credential: response.credential
    };
    
    // Enviar el credential al backend Django
    fetch('http://127.0.0.1:8000/api/auth/google/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (response.ok) {
            // Si la respuesta es exitosa, redirigir a success.html
            console.log("Autenticación exitosa");
            window.location.href = 'success.html';
        } else if (response.status === 403) {
            // Error 403 - usuario no autorizado
            throw new Error('Usuario no autorizado');
        } else {
            // Cualquier otro error de autenticación
            throw new Error('Error de autenticación');
        }
    })
    .catch(error => {
        console.error('Error en la autenticación:', error);
        // Mostrar mensaje de error al usuario
        if (errorMessage) {
            errorMessage.textContent = 'lo sentimos, su usuario no esta creado, no puede ingresar';
            errorMessage.classList.remove('hidden');
        }
    });
}

// Hacer la función global para que Google pueda acceder a ella
window.handleCredentialResponse = handleCredentialResponse;
