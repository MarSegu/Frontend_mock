# Frontend - Sistema de Autenticación con Google

Frontend básico en JavaScript vanilla, HTML y CSS compatible con el backend Django.

## Estructura de archivos

- `index.html` - Página de login con Google Sign-In
- `success.html` - Página de éxito después del login
- `app.js` - Lógica JavaScript para manejar la autenticación
- `styles.css` - Estilos CSS

## Configuración

### 1. Configurar Google Client ID

En el archivo `index.html`, reemplaza `TU_GOOGLE_CLIENT_ID_AQUI` con tu Google Client ID real:

```html
<div id="g_id_onload"
     data-client_id="TU_GOOGLE_CLIENT_ID_AQUI"
     data-callback="handleCredentialResponse">
</div>
```

### 2. Servidor local

Para que funcione correctamente con Google Identity Services, debes servir los archivos desde un servidor web (no puedes abrirlos directamente con file://):

**Opción 1: Python**
```bash
python -m http.server 8080
```

**Opción 2: Node.js (http-server)**
```bash
npx http-server -p 8080
```

Luego accede a: `http://localhost:8080`

### 3. Backend Django

Asegúrate de que tu backend Django esté corriendo en:
```
http://127.0.0.1:8000/api/auth/google/
```

## Funcionamiento

1. El usuario ve campos de correo y contraseña (deshabilitados, solo decorativos)
2. El login real se hace únicamente con el botón de Google
3. Al autenticarse con Google, el credential se envía por POST al backend Django
4. **Éxito**: Redirige a `success.html` con el mensaje "la conexion es correcta mi papa"
5. **Error 403 o autenticación fallida**: Muestra el mensaje "lo sentimos, su usuario no esta creado, no puede ingresar"

## Formato de la petición al backend

```json
POST http://127.0.0.1:8000/api/auth/google/
Content-Type: application/json

{
  "credential": "eyJhbGciOiJSUzI1NiIsImtpZCI6IjE5ZmUyYTdiNj..."
}
```

## Tecnologías utilizadas

- HTML5
- CSS3 (diseño responsive y gradientes)
- JavaScript Vanilla (ES6+)
- Google Identity Services
