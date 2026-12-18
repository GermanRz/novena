# Novena de Aguinaldos — Proyección Interactiva 16:9

Aplicación web interactiva **100 % offline** (HTML5, CSS3 y Vanilla JS ES6+, sin frameworks ni dependencias externas) diseñada para rezar y proyectar la **Novena de Aguinaldos tradicional colombiana** desde una tablet Android conectada a un video beam en formato horizontal `16:9`.

---

## 1. Uso rápido (100 % offline)

### Opción A: Abrir directamente
Abre `index.html` directamente en Chrome, Edge o Firefox. Todo el contenido y el respaldo vectorial funcionan sin internet y sin servidor.

### Opción B: Servidor local liviano (recomendado para instalar como PWA en tablet)
Desde la carpeta raíz del proyecto:

```powershell
# Con Python 3
python -m http.server 8080
```

Luego abre `http://<IP-de-tu-equipo>:8080` (o `http://localhost:8080`) en Chrome en tu tablet Android y pulsa **Menú → Añadir a la pantalla de inicio / Instalar aplicación**. Gracias a `manifest.json`, la app se abrirá en **pantalla completa horizontal** sin barras del navegador.

---

## 2. Archivos multimedia esperados (Flow / ilustraciones)

El motor multimedia intenta cargar primero el video `.mp4` en bucle continuo; si no existe, busca la imagen `.jpg` correspondiente; si tampoco existe, consulta la escena de respaldo (*fallback*) y, en última instancia, muestra un escenario nocturno *papercut* animado en SVG (nunca íconos de imagen rota).

Mientras las diapositivas pertenezcan a la **misma escena** (por ejemplo, las páginas de una misma oración o las 12 estrofas de Los Gozos), el video **continúa reproduciéndose sin reiniciarse**.

### Especificaciones recomendadas al exportar desde Flow

| Parámetro | Recomendación |
| :--- | :--- |
| **Relación de aspecto** | `8:9` (`960 × 1080 px`, mitad exacta de 16:9 Full HD) o `1:1` (`1080 × 1080 px`) |
| **Formato de video** | `.mp4` — Códec **H.264** (`avc1`, perfil High/Main, `yuv420p`) |
| **Audio** | **Sin pista de audio** (silenciado) para garantizar `autoplay` en Android y reducir peso |
| **Duración y ritmo** | Bucle limpio de `4` a `8` segundos a `24` o `30 fps`, movimiento suave y contemplativo |
| **Respaldo estático** | `.jpg` (`960 × 1080 px` o `1080 × 1080 px`, calidad `82–88 %`) |

### Tabla exacta de nombres de archivo

#### Escenas principales
| Escena (`mediaKey`) | Video esperado (`assets/video/`) | Imagen respaldo (`assets/img/`) | Respaldo automático si falta |
| :--- | :--- | :--- | :--- |
| `portada` | `assets/video/portada.mp4` | `assets/img/portada.jpg` | Placeholder SVG nocturno |
| `todos-los-dias` | `assets/video/todos-los-dias.mp4` | `assets/img/todos-los-dias.jpg` | `portada` → SVG |
| `consideracion` *(genérica)* | `assets/video/consideracion.mp4` | `assets/img/consideracion.jpg` | `portada` → SVG |
| `virgen` | `assets/video/virgen.mp4` | `assets/img/virgen.jpg` | `portada` → SVG |
| `san-jose` | `assets/video/san-jose.mp4` | `assets/img/san-jose.jpg` | `portada` → SVG |
| `gozos` | `assets/video/gozos.mp4` | `assets/img/gozos.jpg` | `portada` → SVG |
| `nino-jesus` | `assets/video/nino-jesus.mp4` | `assets/img/nino-jesus.jpg` | `portada` → SVG |
| `cierre` *(opcional)* | `assets/video/cierre.mp4` | `assets/img/cierre.jpg` | `nino-jesus` → `portada` → SVG |

#### Consideraciones específicas por día (opcionales; si faltan usan `consideracion`)
| Día | Video esperado (`assets/video/`) | Imagen respaldo (`assets/img/`) | Respaldo automático |
| :--- | :--- | :--- | :--- |
| Día 1 (16 Dic) | `assets/video/dia-1.mp4` | `assets/img/dia-1.jpg` | `consideracion` → `portada` → SVG |
| Día 2 (17 Dic) | `assets/video/dia-2.mp4` | `assets/img/dia-2.jpg` | `consideracion` → `portada` → SVG |
| Día 3 (18 Dic) | `assets/video/dia-3.mp4` | `assets/img/dia-3.jpg` | `consideracion` → `portada` → SVG |
| Día 4 (19 Dic) | `assets/video/dia-4.mp4` | `assets/img/dia-4.jpg` | `consideracion` → `portada` → SVG |
| Día 5 (20 Dic) | `assets/video/dia-5.mp4` | `assets/img/dia-5.jpg` | `consideracion` → `portada` → SVG |
| Día 6 (21 Dic) | `assets/video/dia-6.mp4` | `assets/img/dia-6.jpg` | `consideracion` → `portada` → SVG |
| Día 7 (22 Dic) | `assets/video/dia-7.mp4` | `assets/img/dia-7.jpg` | `consideracion` → `portada` → SVG |
| Día 8 (23 Dic) | `assets/video/dia-8.mp4` | `assets/img/dia-8.jpg` | `consideracion` → `portada` → SVG |
| Día 9 (24 Dic) | `assets/video/dia-9.mp4` | `assets/img/dia-9.jpg` | `consideracion` → `portada` → SVG |

#### Escenas individuales por estrofa de Los Gozos (opcional, Fase futura)
En `js/novena-data.js`, cada estrofa dentro de `NOVENA_DATA.gozos.estrofas` incluye `mediaKey: null`. Si deseas asignar un video o imagen distinta a una estrofa específica, cambia `null` por `'gozo-1'` … `'gozo-12'` y guarda el archivo correspondiente:
- `assets/video/gozo-1.mp4` … `assets/video/gozo-12.mp4`
- `assets/img/gozo-1.jpg` … `assets/img/gozo-12.jpg`
- Si el archivo falta, respalda automáticamente a `gozos` → `portada` → SVG.

---

## 3. Controles táctiles y atajos de teclado

| Acción | Tablet / Táctil | Teclado |
| :--- | :--- | :--- |
| Diapositiva siguiente | Deslizar (*swipe*) a la izquierda o botón **Siguiente** | `→` o `Espacio` |
| Diapositiva anterior | Deslizar (*swipe*) a la derecha o botón **Anterior** | `←` |
| Abrir / cerrar Índice del día | Botón **Índice** (esquina superior derecha) | `Esc` |
| Pantalla completa | Botón **Pantalla completa** (esquina superior derecha) | `F` |
| Tamaño de letra (5 niveles) | Botones **`A-`** / **`A+`** (se guarda en `localStorage`) | — |
| Volver a portada | Botón **Inicio** o desde el cajón de Índice | — |

---

## 4. Preparación para control remoto (Fase 2 — Wi-Fi / WebSocket)

Toda la navegación está centralizada en `window.NovenaApp`:

```js
NovenaApp.selectDay(1);         // Días 1..9, o 0 / 'diarias' para oraciones diarias
NovenaApp.goToSlide(4);         // Saltar a índice de diapositiva (base 0)
NovenaApp.goToSection('gozos'); // Saltar por id de sección
NovenaApp.next();
NovenaApp.prev();
NovenaApp.goHome();
NovenaApp.setFontSize(3);       // Niveles 1 al 5
NovenaApp.toggleIndex();
NovenaApp.toggleFullscreen();
NovenaApp.getState();           // Snapshot inmutable del estado actual
```

En cada cambio de estado la aplicación despacha el evento `novena:statechange` sobre `window`:

```js
window.addEventListener('novena:statechange', (event) => {
  console.log('Nuevo estado:', event.detail);
});
```
