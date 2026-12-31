# Garaje compartido: instrucciones para cualquier IA

Cinco aplicaciones web instalables, una por coche, para llevar su mantenimiento: revisiones, avisos, lavados, ITV, seguro, compras, multas y gastos, con el coche en 3D. Cada dueño mejora la suya y los demás pueden copiar lo que les guste. HTML, CSS y JavaScript sin compilación ni servidor.

| Carpeta | Coche | En la web |
|---|---|---|
| `406/` | Peugeot 406, el de Salvador; con motor desmontable | https://garaje-compartido.github.io/garaje/406/ |
| `208/` | Peugeot 208 | https://garaje-compartido.github.io/garaje/208/ |
| `expert/` | Peugeot Expert | https://garaje-compartido.github.io/garaje/expert/ |
| `berlingo/` | Citroën Berlingo | https://garaje-compartido.github.io/garaje/berlingo/ |
| `caddy/` | Volkswagen Caddy | https://garaje-compartido.github.io/garaje/caddy/ |

Creado por Salvador González ([salvagzpr](https://github.com/salvagzpr)) y compartido con sus amigos, sin fines comerciales: `LICENSE.md`.

## Normas que no se deben romper

1. **Trabaje solo en la carpeta del coche de quien se lo pide.** Las demás se leen y se copian, no se cambian. Si no sabe cuál es la suya, pregunte.
2. **Este repositorio es público.** Nunca escriba en él matrículas, bastidores, pólizas, gastos, direcciones ni nombres de los dueños, ni suba copias de datos (`copia-….json` o similares). Esos datos solo viven en el móvil de cada uno.
3. **No cambie el prefijo `garaje-<carpeta>-` de `localStorage` ni el formato de los apuntes** sin escribir antes una conversión: son la única copia de los datos del dueño.
4. **En cada cambio, suba en 1 el número de `C`, en `sw.js`** (`mi-208-1`, `mi-208-2`…). Si no, los móviles pueden seguir con el modelo o las imágenes anteriores. El cambio se ve en la segunda apertura.
5. **Apunte cada mejora en `novedades.json`** de su carpeta: así sale en la página común y los demás la pueden copiar.
6. Si añade, quita o renombra un archivo que la aplicación necesita, póngalo también en `FIJOS`, en `sw.js`.
7. Conserve la línea de derechos del principio de los archivos, `LICENCIAS.txt`, su enlace «Créditos» y los créditos del modelo 3D. Nada de usos comerciales: `CONDICIONES.md`.
8. Parta siempre de la última versión del repositorio, no de un ZIP antiguo: podría deshacer cambios.
9. Antes de entregar, ejecute `python3 revisar.py` en la raíz y corrija lo que diga.

## Apuntar una mejora

`<carpeta>/novedades.json` es una lista; la más reciente, la primera:

```json
[
 {"titulo": "Contador de consumo de aceite",
  "fecha": "2027-01-05",
  "que": "Apunta cuánto aceite se rellena y calcula los litros cada 1.000 km.",
  "archivos": ["app.js", "datos.js"],
  "imagen": "novedades/aceite.webp",
  "de": "expert"}
]
```

- `titulo`, `fecha` (AAAA-MM-DD), `que` y `archivos` son obligatorios. `que`: una o dos frases, para alguien que no programa.
- `imagen` es opcional: una captura de menos de 300 KB dentro de su carpeta, **con datos inventados**.
- `de`: solo si se ha copiado de otro coche; es el nombre de su carpeta.

## Copiar una mejora de otro coche

1. Lea la entrada en `novedades.json` de la otra carpeta y los archivos que cita.
2. Páselo a la carpeta de su dueño **adaptándolo**: no sustituya un archivo entero por el del otro, porque se perderían los cambios propios. `coche.js` es distinto en cada coche.
3. Si la mejora guarda datos, mantenga el prefijo de su carpeta.
4. Suba `C`, apunte la mejora con `de` y revise.

## Cómo trabajar con el dueño

- Puede no saber programar. Háblele claro, en su idioma, y no le pida que edite código.
- **Si tiene acceso de escritura al repositorio** (conector de GitHub o similar), suba el cambio a `main` con un mensaje corto que diga qué mejora. Traiga antes lo último: otro puede haber subido algo.
- **Si no lo tiene,** entregue un ZIP, `cambios.zip`, solo con los archivos nuevos o cambiados, completos y en su sitio dentro de la carpeta del coche (`app.js`, `novedades.json`, `novedades/aceite.webp`…). Dígale que lo suba sin descomprimir en `https://github.com/garaje-compartido/garaje/upload/main/<carpeta>` y pulse «Commit changes». GitHub lo descomprime encima de lo que hay, borra el ZIP, lo revisa y lo publica. Lo que no vaya en el ZIP no se toca. Si falta el aviso de derechos o el número de `C` se ha quedado atrás, lo repone.
- **Si el dueño ya tenía cambios hechos en su propio ZIP** (`mi-<coche>.zip`), puede subirlo entero tal cual. Mejor aún: compárelo con su carpeta, describa cada mejora en `novedades.json` e inclúyalo.
- Diga qué ha probado y qué no. La web tarda un par de minutos en actualizarse. Si en la pestaña «Actions» sale una cruz roja, ahí se lee qué falla.
- Si algo se estropea, se puede volver atrás desde el historial de GitHub. No reescriba la historia ni borre carpetas.

## Qué hay en cada carpeta

| Archivo | Qué contiene |
|---|---|
| `coche.js` | **Lo propio de cada coche:** ficha, datos técnicos, consejos, cambios periódicos y, en `ve3d`, colores del modelo y cámara inicial |
| `index.html` | Estructura y estilos. Los colores de la aplicación son las variables de `:root[data-coche]` |
| `app.js` | Pantallas, formularios, avisos y botones |
| `cuentas.js` | Costes y plazos |
| `datos.js` | Guardado, copia y recuperación (`DATOS`). Una tabla nueva se añade a `T` y así entra en las copias |
| `escena.js` | Escena 3D, materiales (`MAT`), matrícula y animaciones (`ESCENA`) |
| `mugre.js`, `luces.js`, `mando.js`, `lluvia.js` | Suciedad, faros, claxon y lluvia (Open-Meteo, solo si el dueño elige un lugar) |
| `mecanica.js` | Piezas, vistas y guías paso a paso del 406. En los otros coches casi no se usa, pero `escena.js` lo necesita |
| `sw.js`, `manifest.json` | Instalación y uso sin conexión |
| `modelos/` | Modelo 3D, comprimido con meshopt |
| `cartel.webp` | Imagen que se ve mientras carga el 3D y en la página común. Rehacerla si cambia el color o el modelo |
| `vendor/three.min.js` | three.js. No editar |
| `fuente/` | `vista.py` y los programas que generaron el modelo. No hace falta para usarla |

El código admite también una moto y otra forma de guardar los datos en una hoja de cálculo. Aquí no se usan: `LOCAL` es siempre verdadero y `PROPIO` es lo que define `coche.js`.

## Probar

- `python3 -m http.server` en la raíz y abrir `http://localhost:8000/<carpeta>/`. Con doble clic no funciona.
- `python3 <carpeta>/fuente/vista.py` crea `vista.html`, la aplicación en un solo archivo, para enseñársela al dueño. No se sube.
- Compruebe que no hay errores en la consola, que se ve bien a 360 px de ancho, que un apunte sigue ahí al recargar y que «Copia e instalación» guarda y recupera.

## La publicación

`.github/workflows/publicar.yml` se ejecuta con cada cambio: `desempaquetar.py` abre los ZIP y, con `traer.js`, repone lo común, `revisar.py` busca datos personales (si los hay, no publica) y errores, y la web se actualiza. `traer.js` es el paso de datos desde la aplicación anterior; va al final de cada `app.js`. No cambie estos archivos ni `LICENSE.md` o `CONDICIONES.md` sin acordarlo con Salvador.

## La página común

`index.html` de la raíz lee los `novedades.json` de los cinco. Para cambiarla, acuérdelo antes con Salvador: es de todos.
