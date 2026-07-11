# Ruta Magica - MVP navegable

Aplicacion web con estructura de app movil para explorar rutas culturales en Pueblos Magicos de Yucatan. Esta construida con HTML, CSS y JavaScript, sin servidor ni base de datos externa.

## Como ejecutarla

1. Abre la carpeta `ruta-magica` en Visual Studio Code.
2. Instala la extension **Live Server** si todavia no la tienes.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

Tambien puede abrirse directamente `index.html` en el navegador porque no requiere backend.

## Flujo principal

Bienvenida -> Registro o inicio de sesion simulado -> Elegir Izamal -> Inicio -> Misiones -> Detalle cultural -> Completar puntos -> Logro desbloqueado -> Perfil.

Cada vez que se abre o recarga la app, el estado guardado se reinicia para que la demostracion empiece limpia desde la pantalla de bienvenida.

## Funciones principales del MVP

1. **Registro de usuario**
   - Permite crear un perfil con alias y avatar.
   - Guarda temporalmente el perfil durante la sesion de uso.
   - Muestra el alias en inicio, logros y perfil.

2. **Inicio de sesion simulado**
   - Permite ingresar con correo o alias y una contrasena de prueba.
   - No valida contra una base de datos real porque es un MVP escolar.
   - Crea una sesion simulada y permite entrar al flujo principal.

3. **Consulta de informacion cultural**
   - Permite consultar el destino Izamal, la ruta cultural y lugares importantes.
   - El detalle del lugar muestra Historia, Dato curioso y Recomendacion.
   - Incluye una pantalla de experiencias locales.

4. **Progreso de mision e insignia**
   - Simula una ruta con 3 puntos culturales.
   - Registra puntos completados durante el uso de la app.
   - Al completar la ruta otorga +100 puntos y la insignia "Explorador Cultural".

## Evidencia sugerida

- Captura de la pantalla de bienvenida.
- Captura del registro o login simulado.
- Captura del detalle cultural de un lugar.
- Captura de la mision con progreso.
- Captura del logro desbloqueado.
- Video corto mostrando: iniciar sesion, elegir Izamal, consultar informacion y completar la mision.

## Alcance

Esta entrega es un MVP escolar. El GPS, registro real, inicio de sesion con servidor, base de datos, reservas y contenido completo de otros pueblos quedan como funciones futuras.
