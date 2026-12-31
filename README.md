# Pausa Café
## ¿Qué es?
Pausa Café es una cafetería ficticia que creé como proyecto de práctica para diseñar un sitio web. La propuesta combina café de especialidad, repostería y un espacio acogedor para trabajar o relajarse.

## Objetivo de la página
Mostrar la propuesta de Pausa Café, sus especialidades, el menú, el espacio y su ubicación.

## Tecnologías utilizadas
- HTML: Etiquetas y esqueleto de la página, cuidado de la semántica y estructura de la misma
- CSS: Diseño y orden de la página, paleta de colores, fuentes, tamaños etc.
- JavaScript: Interactividad de la página tanto en botones como en menú

## Cómo ejecutar el proyecto localmente
### 1. Verificar la IP y los puertos disponibles
```
ip -4 addr show scope global | awk '/inet / {print $2}' | cut -d/ -f1
ss -tlnp | grep -E ':5500|:8080'
```
### 2. Iniciar un servidor
Puedes usar la extensión Live Server en el puerto 5500 o iniciar un servidor desde la carpeta del proyecto:
```
python3 -m http.server 8080 --bind 0.0.0.0
```
### 3. Abrir el sitio en un celular o una tableta
Con ambos dispositivos en la misma red, abre `http://IP_LAN:PUERTO`. Sustituye `IP_LAN` por la dirección del equipo y `PUERTO` por el puerto del servidor.

## Capturas de pantalla
### Página completa
![Vista completa de Pausa Café](<assets/screenshots/Pausa-Café-vista completa.png>)

### Vista desde una laptop
![Página web desde una laptop](assets/screenshots/Pausa-Café-vista-laptop.png)

### Vista desde una tableta
![Página web desde una tableta](assets/screenshots/Pausa-Café-vista-tableta.png)

### Vista desde un celular
![Página web desde el celular](assets/screenshots/Pausa-Café-vista-celular.png)

## Enlace de la página
https://samuelps08.github.io/pausa-cafe/

## Aclaración
La ubicación y contacto son ficticias, no reales.