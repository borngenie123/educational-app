# Born Genie · Pequeños Genios

La página raíz abre `v05/`. Las carpetas `v02/`, `v03/` y `v04/` conservan versiones anteriores. Para ejecutar la aplicación desde la raíz del repositorio, usa `python -m http.server 8000` y abre http://localhost:8000/.

## Cobertura de v05

El catálogo tiene 70 cursos con seis niveles cada uno. Los 2.279 temas, las 420 evaluaciones integradoras y los 1.891 talleres opcionales se cuentan por separado. La meta declarada es de 60 temas por curso.

| Cursos | Temas por curso |
| --- | ---: |
| Matemáticas, Geografía e Historia antigua | 60 |
| Ciencias Naturales, Biología, Anatomía humana, Química y Física | 60 |
| Gramática española y gramática inglesa | 60 |
| Otros cursos de Español, Inglés, Ciencias e Historia, Lógica y Arte | 24 |
| finance-money | 21 |
| finance-saving | 20 |
| Demás cursos de Finanzas, Tecnología y Vida práctica | 18 |

Faltan 1.921 temas para alcanzar la meta. La cobertura mide cantidad, sin certificar la exactitud pedagógica de cada ejercicio. Ciencias Naturales, Biología, Anatomía humana, Química y Física cuentan con diez temas por nivel y diez preguntas de práctica por tema (600 por curso), con casos de aplicación, justificación, reconocimiento de conceptos y detección de errores. Los ejemplos y explicaciones se amplían sin cambiar identificadores previos. Gramática española e inglesa también tienen 60 temas, diez por nivel, con diez enunciados de práctica por tema generados a partir de las reglas, ejemplos y ejercicios; las demás ramas de ambos idiomas todavía tienen 24 temas por curso.

Una comprobación breve aprobada permite avanzar. El dominio y los 100 puntos requieren aprobar una evaluación completa de diez preguntas distintas. Los talleres opcionales quedan fuera del porcentaje de avance. Los perfiles y su progreso se guardan en el navegador. Los niveles con evaluación integradora ya dominada permanecen disponibles cuando se agregan nuevos temas; los nuevos temas se muestran como pendientes.

## Tutoriales externos

Ciencias Naturales, Biología, Anatomía humana, Química, Física y los dos cursos de Gramática incluyen enlaces seleccionados a videos públicos de YouTube, por nivel y, cuando corresponde, por tema. Se identifica el canal, se enlaza a segmentos relevantes y se avisa que son opcionales, externos y requieren internet. No se inserta un reproductor ni se reproducen automáticamente. Otros cursos se incorporarán progresivamente.

## Prueba de regresión

Con Python 3 y Playwright instalados (`python -m pip install playwright`), usa Chromium del sistema o instala el navegador con `python -m playwright install chromium`. Ejecuta `python tests/regression.py`.

La prueba inicia un servidor local temporal y usa un perfil de navegador aislado. Comprueba la navegación, los bancos de preguntas, las pruebas de ubicación, el avance en Nutrición, el resumen familiar, el simulador y la recarga sin conexión.
