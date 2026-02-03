# 📘 Guía Completa: Cómo Subir tu Proyecto a GitHub

## Paso 1: Crear tu cuenta en GitHub ⭐

1. Ve a https://github.com
2. Click en **"Sign up"** (arriba a la derecha)
3. Completa:
   - **Email**: tu correo electrónico
   - **Password**: una contraseña segura
   - **Username**: elige un nombre de usuario (ejemplo: `ingenierocivil2024`)
4. Verifica tu email
5. Elige el plan **FREE** (gratis)

---

## Paso 2: Instalar Git en tu computadora 💻

### Windows:
1. Descarga Git desde: https://git-scm.com/download/win
2. Ejecuta el instalador
3. Deja todas las opciones por defecto
4. Click "Next" hasta terminar

### Mac:
Abre la Terminal y ejecuta:
\`\`\`bash
xcode-select --install
\`\`\`

### Linux (Ubuntu/Debian):
\`\`\`bash
sudo apt-get update
sudo apt-get install git
\`\`\`

---

## Paso 3: Configurar Git (Primera vez) ⚙️

Abre la **Terminal** (Mac/Linux) o **Git Bash** (Windows) y ejecuta:

\`\`\`bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu-email@ejemplo.com"
\`\`\`

**Ejemplo:**
\`\`\`bash
git config --global user.name "Juan Pérez"
git config --global user.email "juanperez@gmail.com"
\`\`\`

---

## Paso 4: Crear un repositorio en GitHub 📦

1. Inicia sesión en GitHub
2. Click en el botón **"+"** (arriba a la derecha)
3. Selecciona **"New repository"**
4. Completa:
   - **Repository name**: `utn-civil-roadmap`
   - **Description**: "Roadmap interactivo para Ingeniería Civil UTN"
   - Deja marcado **"Public"**
   - **NO** marques "Add a README file"
5. Click en **"Create repository"**

---

## Paso 5: Descargar el proyecto que te creé 📥

El proyecto completo está en la carpeta `/home/claude/utn-civil-roadmap`

Necesitas descargarlo a tu computadora:

**Opción A: Desde esta interfaz**
- Los archivos están listos para descargar

**Opción B: Crear manualmente**
- Puedes copiar cada archivo que te mostré

---

## Paso 6: Inicializar Git en tu proyecto 🎯

Abre la terminal en la carpeta del proyecto y ejecuta:

\`\`\`bash
# Ve a la carpeta del proyecto
cd /ruta/a/tu/proyecto/utn-civil-roadmap

# Inicializa Git
git init

# Agrega todos los archivos
git add .

# Crea tu primer commit
git commit -m "Primer commit: proyecto inicial"
\`\`\`

---

## Paso 7: Conectar con GitHub y subir 🚀

Copia el URL de tu repositorio de GitHub (aparece después de crearlo).
Ejemplo: `https://github.com/tuusuario/utn-civil-roadmap.git`

Ejecuta en la terminal:

\`\`\`bash
# Conecta tu repositorio local con GitHub
git remote add origin https://github.com/TUUSUARIO/utn-civil-roadmap.git

# Sube el código
git branch -M main
git push -u origin main
\`\`\`

**Te pedirá usuario y contraseña de GitHub:**
- Username: tu nombre de usuario
- Password: usa un **Personal Access Token** (ver paso 8)

---

## Paso 8: Crear Personal Access Token (necesario) 🔑

GitHub ya no acepta contraseñas. Necesitas un token:

1. Ve a GitHub → Settings (tu perfil)
2. Scroll hasta **"Developer settings"** (abajo a la izquierda)
3. Click en **"Personal access tokens"** → **"Tokens (classic)"**
4. Click **"Generate new token"** → **"Generate new token (classic)"**
5. Dale un nombre: "Token para proyectos"
6. Marca el checkbox **"repo"** (completo)
7. Click **"Generate token"**
8. **COPIA EL TOKEN** (solo se muestra una vez)
9. Usa este token como contraseña cuando hagas `git push`

---

## Paso 9: Verificar que funcionó ✅

1. Ve a tu repositorio en GitHub: `https://github.com/tuusuario/utn-civil-roadmap`
2. Deberías ver todos tus archivos

---

## Paso 10: Deploy en Vercel (Opcional pero recomendado) 🌐

1. Ve a https://vercel.com
2. Click **"Sign up"** y usa tu cuenta de GitHub
3. Click **"Add New..."** → **"Project"**
4. Busca tu repositorio `utn-civil-roadmap`
5. Click **"Import"**
6. Vercel detecta automáticamente Vite
7. Click **"Deploy"**
8. ¡Listo! En 2 minutos tendrás tu app en línea

---

## 🎉 ¡Felicitaciones!

Tu proyecto ahora está:
- ✅ En GitHub (control de versiones)
- ✅ En línea con Vercel (si lo deployaste)
- ✅ Listo para compartir

---

## Comandos Git útiles para el futuro 📝

\`\`\`bash
# Ver estado de archivos
git status

# Agregar cambios
git add .

# Crear commit
git commit -m "Descripción de cambios"

# Subir cambios a GitHub
git push

# Bajar cambios de GitHub
git pull

# Ver historial
git log
\`\`\`

---

## Problemas comunes 🔧

### "Permission denied"
- Verifica tu token de acceso
- Asegúrate de usar HTTPS, no SSH

### "Repository not found"
- Verifica el URL del repositorio
- Verifica que el repo sea público o tengas acceso

### "Failed to push"
- Primero haz `git pull`
- Luego `git push`

---

## 🆘 ¿Necesitas ayuda?

Si algo no funciona:
1. Copia el mensaje de error exacto
2. Busca en Google: "git [tu error]"
3. Stack Overflow tiene casi todas las respuestas

---

## 📚 Recursos adicionales

- **GitHub Docs**: https://docs.github.com
- **Git Tutorial**: https://www.atlassian.com/git/tutorials
- **Video tutorial**: Busca "git github tutorial español" en YouTube
