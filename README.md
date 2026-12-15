# El Equilibrio del Sanedrín — Edición Guasa del Cuartel

Juego casual de navegador (móvil y ordenador) inspirado en **Los 4 Doctores de la Ley** de la Corporación Bíblica *Los Doctores de la Ley – «La Sentencia de Jesús»* de la Semana Santa de Puente Genil.

## Cómo se juega
- Desliza cada carta a la **izquierda** (`←` / *¡A rajatabla!*) para aplicar la postura estricta de **Shammai y Zadok**.
- Desliza a la **derecha** (`→` / *¡Con guasa!*) para elegir la postura comprensiva de **Hillel y Gamaliel**.
- Mantén el equilibrio entre **Rigor de la Ley** y **Gracia y Compasión** sin que ninguna barra llegue a `0` ni a `100`.

## Estructura del proyecto
- `index.html`: Estructura principal de la aplicación.
- `styles.css`: Diseño *mobile-first* con estética cofrade nocturna.
- `game.js`: Lógica del juego, retratos SVG de los 4 Doctores, audio sintetizado y los 26 dilemas (fáciles de editar en el array `DILEMAS`).
- `favicon.svg`: Icono de pestaña.
- `render.yaml`: Configuración lista para desplegar en **Render** como *Static Site*.

## Subir a GitHub y desplegar en Render (gratis)

### 1. Subir a GitHub
1. Crea un nuevo repositorio vacío en [github.com/new](https://github.com/new) (por ejemplo, `equilibrio-del-sanedrin`).
2. Sube todos los archivos de esta carpeta a la raíz del repositorio (puedes arrastrarlos directamente desde *Add file → Upload files* en GitHub o usar Git desde tu ordenador):
   ```bash
   git init
   git add .
   git commit -m "Primera versión: El Equilibrio del Sanedrín"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/equilibrio-del-sanedrin.git
   git push -u origin main
   ```

### 2. Vincular con Render (Static Site)
**Opción rápida (manual):**
1. Entra en [dashboard.render.com](https://dashboard.render.com/) e inicia sesión con tu cuenta de GitHub.
2. Pulsa **New +** → **Static Site**.
3. Selecciona tu repositorio `equilibrio-del-sanedrin`.
4. Configura los campos así:
   - **Build Command:** *(déjalo vacío)*
   - **Publish Directory:** `.`
5. Pulsa **Create Static Site**. En unos segundos tendrás tu enlace `https://equilibrio-del-sanedrin.onrender.com` listo para compartir por WhatsApp.

**Opción Blueprint (automática con `render.yaml`):**
1. En Render, pulsa **New +** → **Blueprint**.
2. Selecciona tu repositorio y pulsa **Apply**. Render leerá `render.yaml` y lo desplegará automáticamente.
