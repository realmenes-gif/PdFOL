# Temas de PdFOL (tienda)

PdFOL (desde la v5.9.0) lee `indice.json` de esta carpeta en Apariencia › **Tienda de temas**.
Subir un tema nuevo **no necesita actualizar el programa**, salvo que use un estilo de íconos nuevo.

## Agregar un tema
1. Crear `<id>.json` (formato abajo) y su vista previa `<id>.png` (690 px de ancho; la cinta en claro y en oscuro).
2. Sumarlo en `indice.json` (`id`, `nombre`, `version`, `minimo`, `descripcion`, `archivo`, `vista`).
3. Para mejorar un tema ya publicado: subir `version` (en el archivo y en el índice). La tienda ofrece «Actualizar».

## Formato del tema
- `nombre`: como aparece en Apariencia. Si es igual al de un tema de fábrica, lo reemplaza.
- `minimo`: versión de PdFOL de Windows que necesita; `minimo_android`: versión de la app de Android (la tienda avisa «Necesita actualizar»).
- `solo_oscuro`: `true` lo deja siempre en modo oscuro.
- `colores`: cada clave es `["#claro", "#oscuro"]`: `lat_ini` (barra de título), `lat_fin`, `lat_sel`, `fondo`,
  `tarjeta`, `borde`, `linea`, `texto`, `texto2`, `acento`, `acento_h`, `suave`, `suave_h`, `campo`, y opcional `barra_txt`.
- `barra_oscura`: `[claro, oscuro]` botones blancos de la barra de título de Windows.
- `iconos.estilo`: `clasico`, `fluent`, `profesional`, `grafito` o `negro` (lo que sabe dibujar PdFOL 5.9.0).
  Ajustes opcionales:
  - `radio` (0 a 0.5; 0.5 = círculo), `trazo` (grosor, 1 = normal), `opacidad` (fluent, 0–255),
  - `brillo` (grafito, 0–255), `fondo_icono` (grafito/negro, color), `tono` (negro, giro del degradado),
    `borde` (negro, grosor del borde; 0 = sin borde),
  - `mono` (`["#claro", "#oscuro"]`: todos los íconos de la cinta de un color),
  - `viva` (lista de colores para los íconos grises), `aclarar_oscuro` (0–1), `colores` (`{"guardar": "#hex", ...}`).

## Dibujo en la cinta (desde PdFOL 5.9.6)
- `decoracion.png`: PNG con fondo transparente en base64 (alto ~170 px, ancho libre). Se dibuja a la derecha de la
  cinta, en el espacio libre; si no entero, se recorta por la izquierda (lo importante va a la derecha).
  Las versiones anteriores lo ignoran y usan solo los colores. Ejemplo: `navidad.json`.
