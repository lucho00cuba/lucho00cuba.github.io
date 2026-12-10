# Guía de desarrollo

## Identidad y dirección visual

Este es el blog personal de lucho00cuba, centrado en infraestructura, automatización y desarrollo de software. Su interfaz debe transmitir claridad, curiosidad y cercanía, con un carácter técnico y personal. El idioma actual de la interfaz es inglés; conserva la coherencia del texto existente salvo que se solicite cambiarlo.

La dirección visual se inspira en la claridad, jerarquía, espacio y facilidad de uso de los productos Google, pero debe tener identidad propia. Evita copiar marcas, logotipos o composiciones reconocibles. Prioriza contenido legible, títulos sólidos de alto contraste, azul contenido para acciones, superficies discretas, bordes suaves y sombras sutiles. Evita introducir degradados en texto esencial o decoración que compita con los artículos.

Mantén la experiencia cuidada en móvil y escritorio, así como en los temas claro y oscuro. Comprueba contraste, navegación por teclado, estados de foco, controles táctiles y preferencias de movimiento reducido cuando modifiques elementos relacionados. Prefiere controles semánticos y etiquetas accesibles.

## Estructura y convenciones

- El sitio usa Astro, MDX, UnoCSS y Sass. Reutiliza componentes y convenciones existentes antes de añadir dependencias.
- `src/layouts/` define las estructuras compartidas; `src/components/` contiene navegación, tarjetas y componentes reutilizables; `src/pages/` contiene las rutas.
- `uno.config.ts` define colores y atajos; `src/styles/global.scss` reúne estilos globales y `src/styles/markdown-standard.scss` controla la lectura de artículos. Mantén los cambios visuales coherentes entre estos puntos y evita valores duplicados innecesarios.
- La página About obtiene el README del perfil de GitHub como fuente única. Conserva este comportamiento salvo indicación expresa; no crees una biografía paralela que haya que mantener por separado.
- Guarda los nuevos recursos públicos de la interfaz en `public/assets/`. Algunas rutas antiguas de `public/` son utilizadas por posts y deben permanecer disponibles mientras existan esas referencias.
- Ignora el contenido de `posts/` y `_posts/`: no lo edites ni lo uses como objetivo de cambios salvo petición expresa. Puedes comprobar su renderizado cuando sea necesario para verificar la interfaz.
- Conserva las atribuciones existentes del framework y del tema, así como el crédito de asistencia de Codex, salvo indicación expresa.

## Validación

Ejecuta `pnpm build` para cambios que afecten a la generación o a las vistas. La compilación obtiene contenido remoto de GitHub y necesita acceso a la red. Cuando cambies la interfaz, comprueba las vistas afectadas en tamaños de escritorio y móvil y, si corresponde, en ambos temas. Indica cualquier comprobación que no se haya podido completar.
