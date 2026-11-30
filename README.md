<div align="center">

# ⚡ OVERDRIVE

**4 juegos arcade de neón en una sola PWA, hechos para el móvil.**
Runner de velocidad · galaxia en 3D · mazmorras en 3D · arena de supervivencia

### [▶ JUGAR AHORA](https://ahiram1701.github.io/overdrive/)

[![CI](https://github.com/ahiram1701/overdrive/actions/workflows/ci.yml/badge.svg)](https://github.com/ahiram1701/overdrive/actions/workflows/ci.yml)
[![Deploy](https://github.com/ahiram1701/overdrive/actions/workflows/deploy.yml/badge.svg)](https://github.com/ahiram1701/overdrive/actions/workflows/deploy.yml)
![PWA](https://img.shields.io/badge/PWA-instalable%20y%20offline-5a0fc8)
![Sin dependencias](https://img.shields.io/badge/runtime-0%20dependencias-ff2bd6)
![Tests](https://img.shields.io/badge/tests-unitarios%20%2B%20E2E%20con%20bots-30d158)
[![Licencia](https://img.shields.io/badge/licencia-todos%20los%20derechos%20reservados-lightgrey)](LICENSE)

<img src="docs/gameplay.gif" width="270" alt="Partida del Runner a toda velocidad, con explosiones y combo">

<img src="docs/menu.png" width="180" alt="Menú con los 4 juegos"> <img src="docs/galaxy.png" width="180" alt="Galaxia en 3D"> <img src="docs/pecio.png" width="180" alt="Pecios: sala en 3D con botín"> <img src="docs/hangar.png" width="180" alt="Hangar con las naves exclusivas">

</div>

## Qué es OVERDRIVE

Un **arcade de neón** con cuatro juegos completos que comparten nave, hangar, rango, logros y misiones. Se juega en el navegador del móvil, **se instala como una app** y **funciona sin conexión**. Está escrito a mano, sin motores ni librerías: HTML, CSS y JavaScript nativos sobre Canvas, con un **motor 3D propio** para la Galaxia y Pecios.

## Los 4 juegos

| | Juego | De qué va | Lo más destacado |
|---|---|---|---|
| <img src="docs/gameplay.png" width="110" alt="Runner"> | **🏁 RUNNER** | Corres solo por una pista de neón: esquiva, salta, deslízate y rompe con DASH. | Near-miss, combo hasta x99, OVERDRIVE, 6 jefes, cartas y sinergias. Con **Campaña**, **Expedición** (roguelite con mapa), **Carreras** contra rivales IA y **Mutación** del día. |
| <img src="docs/galaxy.png" width="110" alt="Galaxia"> | **🌌 GALAXIA** | Un juego de naves en 3D con la cámara detrás: explora, mina, comercia y lucha en 30 sistemas. | Vuelo libre con rizos, facciones y territorio, historia en 3 actos + crónica sin fin, fabricación, astillero, puestos avanzados y sucesos vivos. |
| <img src="docs/pecio.png" width="110" alt="Pecios"> | **🏚️ PECIOS** | Mazmorras en 3D con tu nave: sala a sala por pecios abandonados, disparando sola. | Botín con rareza, **sets y legendarios únicos**, mímicos, salas ocultas, **jefes cada 3 plantas**, modo sin fin, taller y bóveda. Su propia moneda, 🔩. |
| <img src="docs/arena.png" width="110" alt="Arena"> | **⚔️ ARENA** | *Survivors* en vista cenital: oleadas cada vez más grandes durante 10 minutos. | Sube de nivel y elige mejoras, armas que **evolucionan**, 4 mapas con sus jefes y modo sin fin. |

Cada juego tiene su **🏆 nave exclusiva**, que se gana jugándolo y luego sirve en los cuatro: ⚡ **Centella** (Runner), 🌌 **Errante** (Galaxia), ♻️ **Carroñero** (Pecios) y 🌋 **Gladiador** (Arena).

## Características

- **Una sola progresión para todo:** tu nave del hangar (con su árbol de mejoras y su estilo) juega en los cuatro juegos. Rango de piloto, **104 logros** con estilos exclusivos, misiones diarias, colección y prestigio.
- **Motor 3D propio sobre Canvas 2D:** proyección, recorte contra el plano cercano y orden por profundidad hechos a mano. La Galaxia corre a ~2 ms por fotograma en el móvil y una sala de Pecios, por debajo de 1 ms.
- **Pensado para el móvil:** controles táctiles por gestos y joystick virtual, vibración (Android), textos que se ajustan a cualquier pantalla y modo a pantalla completa.
- **PWA:** se instala desde el navegador, funciona sin conexión y **se actualiza sola** al volver al menú (la versión instalada aparece en Ajustes).
- **La GUÍA:** un robot explica cada juego la primera vez y lo nuevo cuando aparece. Mientras lees, la partida se para.
- **Siempre justo:** los ataques avisan antes de llegar, y los tests ponen a **bots a jugar** para comprobar que ninguna pista, sala o jefe es imposible.

## 📲 Instalar en el móvil

1. Abre **https://ahiram1701.github.io/overdrive/** en Chrome (Android) o Safari (iOS).
2. Elige **Añadir a pantalla de inicio** o **Instalar app**.
3. Se abre a pantalla completa y funciona **sin conexión**.

La vibración solo funciona en Android; iOS no soporta `navigator.vibrate`.

## 🎮 Controles

| | Móvil | Teclado |
|---|---|---|
| **Runner** | deslizar ← → ↑ ↓ · doble toque = DASH · botón ⚡ habilidad | flechas / WASD · Espacio = DASH · E/Q = habilidad |
| **Galaxia** | joystick donde apoyes el dedo · ↺ ↻ alabeo · palanca MOTOR · 🔫 disparo · doble toque = tonel | WASD / flechas · Q/E alabeo · R/F motor · Espacio dispara · Shift impulso · M misil · X tonel |
| **Pecios** | dedo como joystick (arriba avanza, lados giran) · 💨 esquive · ⚡ habilidad · mochila 🧰 📡 🌀 | flechas / WASD · Espacio = esquive · E = habilidad |
| **Arena** | arrastra para moverte · disparo automático · doble toque = DASH | WASD / flechas · Espacio = DASH · E = habilidad |
| **Pausa** | botón ❚❚ | P / Esc |

## Los juegos en detalle

<details>
<summary><b>🏁 RUNNER: modos, obstáculos, jefes, cartas y sinergias</b></summary>

#### 🎮 Controles

| Acción | Móvil | Teclado |
|---|---|---|
| Cambiar de carril | deslizar ← → | ← → / A D |
| Saltar | deslizar ↑ | ↑ / W |
| Deslizarse (en el aire: caída rápida) | deslizar ↓ | ↓ / S |
| **DASH**: rompe lo que tengas delante | doble toque | Espacio |
| Pausa | botón ❚❚ | P / Esc |

Puedes encadenar swipes sin levantar el dedo.

#### 🚦 Leer los obstáculos

El **cuerpo** te dice qué es y el **chevrón** (▲ ▼) qué hacer, igual en todos los biomas:

| Aspecto | Qué hacer | Qué es |
|---|---|---|
| 🟥 **Magenta** con X | Cambia de carril o haz DASH (no se puede saltar) | muros, muros móviles (▶ indica hacia dónde van), puertas |
| 🟨 **Amarillo ▲** | Salta | barreras, láser bajo |
| 🟦 **Cian ▼** | Deslízate por debajo (tampoco se salta) | barra colgante, láser alto |
| 🔴 **Rojo con picos** | Esquiva; si lleva ▲, también se puede saltar | disparos del jefe y del Cazador, minas |
| 🟢 **Verde** | ¡Ve a por él con DASH! | núcleo del jefe |
| 🟡 **Rombo dorado** con destello | Cógelo | monedas (lo único dorado de la pista) |

**Elementos especiales:**
- **Pinzas** (magenta ▶◀): dos mandíbulas cierran un carril justo antes de llegar.
- **Rodillos** (amarillo ▲): ruedan hacia ti más rápido que la pista.
- **Plataformas que caen** (cian ▼): bajan del techo en el último momento.
- 🌀 **Portales**: te cambian de carril; la flecha indica a cuál.
- 🟢 **Rampas**: te lanzan por los aires con un arco de monedas.
- **Rieles**: súbete saltando su punta y haz *grind*, que suma puntos, combo y overdrive mientras lo recorres.
- 🎯 **Dianas**: rómpelas con DASH, láser u overdrive para un bonus.

#### 🔥 Cómo sacar puntos

- **Near-miss:** pasa rozando un obstáculo justo después de moverte. Si lo haces en el último instante es un **¡PERFECTO!**, con cámara lenta incluida.
- **Combo (x1 → x99):** sube con near-miss, roturas y monedas. Si pasan 3 s sin hacer nada empieza a bajar, y un golpe lo reinicia.
- **OVERDRIVE:** se carga con near-miss y roturas. Durante unos segundos eres invencible, todo lo que tocas explota, vas un 50% más rápido y puntúas el doble.
- **Escudos (máx. 3):** cada uno aguanta un golpe, pero un golpe nunca da nada: pierdes el escudo, el combo y medio overdrive. Solo se consiguen en bifurcaciones, cofres, cartas o con **Vampiro**, que da uno cada 12 near-miss.
- **El Cazador:** si pasas 3 s sin tocar nada aparece un dron que marca tu carril en rojo y dispara. Sus disparos atraviesan la invulnerabilidad. Esquiva 2 seguidos y se retira con un **¡ESCAPASTE!** y bonus. Cada vez que vuelve, tarda menos en aparecer.
- **Velocidad:** no para de subir. Hay avisos a los 500 km/h, en MACH 1, en MACH 2…

#### 🛣️ Estructura de una partida

1. **Tramos** con biomas que rotan: Neón urbano, Túnel de lava, Vacío glitch e Hiperespacio. En mitad de un tramo puede saltar un **evento**: controles invertidos, mundo al revés, lluvia de monedas o "solo near-miss".
2. Al final de cada tramo, una **bifurcación**: elige carril según la recompensa (☠️ Riesgo x2, 🛒 Tienda, 🎁 Cofre, 🛡️ Escudo, 🪙 Monedas, 🃏 Cartas raras).
3. Después **eliges 1 de 3 cartas**. Las cartas cambian las reglas y se combinan en sinergias.
4. **Cada 3 tramos, un jefe.** Esquiva sus disparos y **pasa por sus núcleos verdes** antes de que escape: tocarlos le hace daño, y con DASH el golpe es **crítico (doble)**. El núcleo blindado del Censor solo cede al DASH.
5. **🔥 Presión:** desde el tramo 9, cada 3 tramos sube un nivel (hasta 6): las filas vienen más juntas, hay más sucesos y, tras tres vueltas, los biomas cambian de orden. Logros a los tramos 25 y 40.
6. Al morir ganas **gemas 💎** para el hangar, y las **🪙 que no gastaste** van a tu cartera.

#### 🌍 Biomas, set pieces y eventos

- **Cada bioma tiene su mecánica:**
  - **Túnel de lava:** ríos de lava que recorren un carril.
  - **Vacío glitch:** muros que saltan de carril; un fantasma verde marca el destino antes.
  - **Hiperespacio:** gravedad baja, con saltos más largos y flotantes.
  - **Neón urbano:** cortinas de láser bajo y alto seguidas.
  - **❄️ Glaciar** (el 5.º): **carámbanos** que caen sobre dos carriles (su sombra los anuncia; cambia al libre) y **crestas de hielo** de lado a lado que hay que saltar, bajo una aurora. En la Campaña sale en los sectores generados múltiplos de 5 (5, 10, 15…).
- **Set pieces:** desde el tramo 3, a veces aparece una secuencia guionizada con aviso: **TÚNEL** (rieles y portales), **ESTAMPIDA** (oleada de rodillos), **LLUVIA DE MINAS** o **AGUJERO DE GUSANO** (el mundo gira).
- **Eventos:** controles invertidos, mundo al revés, lluvia de monedas, solo near-miss, **apagón** (solo ves lo cercano), **tormenta magnética** (todas las monedas vienen a ti) y **combo doble**.

#### 👾 Jefes

Cada 3 tramos aparece un jefe. Hay 6, cada uno con su forma, sus ataques y una **segunda fase** al llegar al 50% de vida:

| Jefe | Fase 1 | Fase 2 |
|---|---|---|
| **Gusano de neón** | disparos | + lluvia de muros |
| **Ojo del vacío** | rayo (marca los carriles en rojo antes de disparar) | + disparos |
| **Devorador** | minas + succión hacia su carril | + disparos |
| **El Censor** | ráfaga en todos los carriles menos uno; núcleo **blindado** (el láser rebota: solo DASH) | + rayo |
| **Mamá Ovni** | disparos + dianas | ráfaga + dianas + minas |
| **❄️ Leviatán de hielo** | carámbanos en dos carriles + disparos | + congela la pista (cresta que hay que saltar) |

Derrotar al Leviatán da el logro **Deshielo**.

#### 🗺️ Campaña

Además del modo infinito hay una **campaña de 16 niveles** en 4 sectores (Distrito neón, Forja de lava, El vacío e Hiperespacio):
- Cada nivel tiene **pista fija** (siempre la misma, para aprendértela), un número de tramos y una **línea de META**. El 4.º nivel de cada sector es un **jefe**.
- **3 estrellas por nivel:** llegar a la meta (o derrotar al jefe) y dos objetivos más, como "sin perder escudos", "25 near-miss", "combo x35" o "120 monedas". Las estrellas se guardan: nunca se pierden.
- Superar un nivel abre el siguiente; los **sectores se abren con estrellas** (6, 15 y 26).
- La primera vez que superas un nivel ganas sus gemas, y cada estrella nueva da +5 💎.
- Los tests comprueban que el bot llega a la meta de **todos** los niveles sin un solo golpe: ninguna pista fija es injusta.
- **Y no se acaba:** tras el sector 4 llegan los **sectores generados** (5, 6, 7…), siempre los mismos para todos:
  - cada uno con nombre propio, a veces con **dos biomas que se alternan**;
  - cada nivel trae **1–2 modificadores fijos**, y la dificultad sigue subiendo;
  - desde el sector 6, uno de cada dos acaba en un **JEFE ÉLITE**: ataques de su fase 2 desde el principio, uno prestado de otro jefe y +50% de vida;
  - cada sector se abre al vencer al jefe del anterior, y el mapa enseña siempre el siguiente cerrado.

#### 🧭 Expedición

El runner convertido en **roguelite con mapa**: 3 actos, y en cada uno eliges tu ruta por un mapa que se ramifica (la salida abajo, el jefe arriba).
- **Nodos:**
  - 🛣️ Tramo (al final, una carta);
  - ☠️ Élite: tramo duro, con carta rara;
  - 🛒 Tienda;
  - ❓ Evento: 12 decisiones de riesgo y recompensa, como un casino, un altar o una nave abandonada;
  - 🎁 Tesoro;
  - 🔥 Descanso: +1 escudo o sube de nivel una carta;
  - 🔨 **Forja**: sube 2 cartas de nivel, o funde 40 🪙 en una carta épica;
  - 👾 Jefe.
- Escudos, monedas y cartas te acompañan todo el viaje. Si caes, se acaba.
- **🏺 Reliquias** (10, eliges 1 de 3): las dan siempre los jefes, a veces los élites y los tesoros, y eventos como el Oráculo o el Contrabandista. Duran toda la expedición: Escudo de cristal (el primer golpe de cada tramo no cuenta), Avaro, Brasa eterna, Coleccionista (una carta más para elegir), Corazón de reserva, Hucha, Imán eterno, Gema del viajero, Cartógrafo y Pluma de fénix (una vida extra). Se ven arriba del mapa.
- **18 eventos** (6 nuevos: Oráculo, Contrabandista, Reliquia maldita, Espejo gemelo, Ruleta y Peregrino).
- **Acto 4 · EL ABISMO:** tras completar una expedición, las siguientes tienen un 4.º acto con jefe ÉLITE. Logro **Del abismo**.
- Cada acto superado da gemas; completar la expedición da un buen premio de XP. Logros propios.

#### 🏁 Carreras

- **5 copas de 3 pistas** (Neón, Magma, Vacío, **Glaciar** y **Leyenda**, que mezcla biomas) contra **3 rivales IA con personalidad**:
  - **BRUTO** busca tu carril y empuja;
  - **SEDA** corre limpio;
  - **CHISPA** mete acelerones.
- Los rivales corren por la **misma pista** y esquivan sus obstáculos (cada copa los hace más hábiles). Con DASH u overdrive **los sacas de la pista**.
- **Chocar frena, no mata**: la carrera siempre acaba. Posición en directo y podio con puntos (10/6/3/1); al final de la copa, medalla. Cada medalla abre la copa siguiente.
- **Tu fantasma:** se guarda tu mejor carrera de cada pista y la próxima vez corres contra ella (el HUD dice a cuántos segundos vas).
- **Rivales que se adaptan:** si en una pista vas muy rápido, aprietan un poco (±3 %); si te cuesta, aflojan.
- **⏱️ CONTRARRELOJ** (pestaña en Carreras): cada pista de las copas abiertas, sin rivales. Solo tú, el reloj y tu fantasma, con tres tiempos objetivo 🥇🥈🥉 (el oro pide overdrive). Logro **Cronómetro** por 5 oros.

#### 🧪 Modificadores y mutación del día

- **12 modificadores** que cambian las reglas a cambio de **más puntos y gemas**:
  - Turbo, Caos, Campo minado, Cristal, Jefazos, Cazador voraz;
  - Avaricia, Ingravidez, Frágil, Sin DASH, Niebla y Al revés.
- Se activan con el ⚙️ de la tarjeta **RUNNER**, y se recuerdan para la próxima partida.
- El bonus se multiplica: Turbo + Cristal = x2,08 puntos. Las gemas suben la mitad, con tope x3.
- Se **desbloquean con el rango**, uno cada pocos rangos: siempre hay uno nuevo a la vista.
- **🧬 Mutación del día:** cada día, 2 modificadores y la misma pista para todos. El primer intento paga **x1,5 gemas**.
- Los tests comprueban que el bot sobrevive sin golpes con cada modificador que cambia la pista.

#### ⚖️ Balance

El juego engancha mientras haya que esquivar. Por eso **ninguna build puede vivir invulnerable**, y un test del bot lo comprueba:
- **Overdrive:** carga más despacio y, al acabar, se **recalienta 5 s** (barra gris: "RECALENTANDO"); no se puede encadenar uno tras otro.
- **Topes:** cargas de overdrive x1,5, duración 7 s, 3 cargas de DASH y recarga mínima de 2,4 s.
- **Cartas repetidas, menos efecto:** Cargador +35/+25/+15%, Overdrive+ +2/+1,5/+1 s, Recarga rápida −20/−15/−10%. La carta dice cuánto da la siguiente copia.
- **Vampiro** pide cada vez más near-miss por escudo (12, 18, 24…), y Doble carga solo se puede coger una vez.
- **Medido con el bot** en 120 s, con el árbol al máximo:
  - ninguna nave pasa del 28% del tiempo en overdrive ni del 35% invulnerable en total;
  - Nova con la build más rota se queda en ~34%;
  - antes: Viper 64%, Nova 84% y Nova rota 96%.

<!-- CARDS:START -->
### Cartas
| | Carta | Rareza | Efecto | Máx. |
|---|---|---|---|---|
| 🧲 | **Imán** | común | Atrae las monedas cercanas. Se acumula. | 3 |
| ⚡ | **Doble carga** | rara | +1 carga de DASH. | 1 |
| 🛡️ | **Escudo** | rara | Aguanta 1 golpe (máximo 3 escudos). | 2 |
| 👁️ | **Reflejos** | común | Ventana de near-miss más grande y cámara lenta más larga. | 3 |
| 💉 | **Adrenalina** | rara | Cada near-miss recarga un cuarto de carga de DASH. | 1 |
| 🌋 | **Terremoto** | rara | Al aterrizar de un salto destruyes lo que tengas delante en tu carril. | 1 |
| 🦘 | **Salto doble** | rara | Salta otra vez en el aire. Bien medido, ¡pasas por encima de los muros! | 1 |
| 💥 | **Dash ancho** | rara | Tu DASH destruye obstáculos en los 3 carriles. | 1 |
| 🧨 | **Explosivo** | épica | Lo que rompes explota y arrasa todo lo cercano en cadena. | 1 |
| 🔥 | **Overdrive+** | común | El OVERDRIVE dura +2 s. | 3 |
| 🔋 | **Cargador** | común | El OVERDRIVE se llena un 35% más rápido. | 3 |
| 🪙 | **Monedas de oro** | común | Cada moneda vale +1. | 3 |
| 💎 | **Pacto de cristal** | épica | x3 PUNTOS… pero pierdes un carril para siempre. | 1 |
| 🚀 | **Nitro loco** | épica | +50% de velocidad y x2 PUNTOS. | 1 |
| 🧛 | **Vampiro** | rara | Ganas un escudo a los 12 near-miss; cada uno siguiente pide 6 más. | 1 |
| 🧷 | **Seguro de combo** | común | Perder un escudo no reinicia tu combo. | 1 |
| ⏱️ | **Recarga rápida** | común | El DASH recarga un 20% más rápido. | 3 |
| 🪶 | **Ágil** | común | Cambias de carril y saltas más rápido. | 2 |
| 🏎️ | **Turbo** | común | +10% de velocidad y +10% de puntos. | 2 |
| 🔩 | **Chatarrero** | común | +15 🪙 al empezar cada tramo. Se acumula. | 2 |
| 🍀 | **Fortuna** | común | Más cartas raras y épicas en las elecciones. | 2 |
| 🪁 | **Aerodinámica** | común | Saltas más alto y caes más despacio. | 2 |
| 🎯 | **Trofeo** | rara | Escapar del Cazador te da 1 escudo. | 1 |
| 🔧 | **Mecánico** | rara | Cada 3 tramos sin perder escudos, ganas 1. | 1 |
| 🧱 | **Parachoques** | épica | El primer golpe de cada tramo no te quita escudo (sí combo y overdrive). | 1 |
| 💰 | **Tesoro** | épica | x1,5 gemas al acabar la partida. | 1 |

### Sinergias
Si tienes las dos cartas de una sinergia, se activa un efecto extra.

| Sinergia | Combina | Efecto |
|---|---|---|
| **SUPERNOVA** | 🧲 Imán + 🔥 Overdrive+ | En OVERDRIVE las monedas valen x3 y el imán es gigante. |
| **BULLDOZER** | 🧨 Explosivo + 💥 Dash ancho | DASH +50% de duración y recarga un 30% más rápido. |
| **ZEN** | 👁️ Reflejos + 💉 Adrenalina | Los near-miss PERFECTOS cargan un 15% extra de OVERDRIVE. |
| **METEORO** | 🦘 Salto doble + 🌋 Terremoto | Terremoto con doble alcance y +500 puntos por golpe. |
| **KAMIKAZE** | 💎 Pacto de cristal + 🚀 Nitro loco | x2 PUNTOS extra. Sí, otra vez. |
| **SANGRE DORADA** | 🧛 Vampiro + 🪙 Monedas de oro | Cada moneda suma combo extra. |

### Naves (hangar)
| Nave | Coste | Pasiva | Habilidad activa ⚡ | ★ Mutación (árbol, nivel 3) |
|---|---|---|---|---|
| **Viper** | gratis | Equilibrada. La de siempre. | ⏩ **SOBRECARGA** (18 s): 4 s de tiempo bala; los near-miss valen el doble. | Cada near-miss alarga la SOBRECARGA 0,3 s |
| **Brick** | 💎 60 | Empieza con 2 escudos, pero cambia de carril más lento. | 🐏 **ARIETE** (24 s): 2,5 s rompiendo todo lo que tocas (sin poder saltar). | Cada rotura con el ARIETE recarga 1 s |
| **Ghost** | 💎 150 | Ventana de near-miss enorme y DASH que recarga rápido. | 👻 **FASE** (18 s): 1,2 s intangible: lo que atraviesas cuenta como PERFECTO. | Al salir de FASE, una onda rompe lo cercano |
| **Nova** | 💎 300 | OVERDRIVE se llena un 20% más rápido y dura +1 s. | 💥 **ESTALLIDO** (25 s): +10% de overdrive y arrasa todo lo que tienes delante. | ESTALLIDO carga un 25% de OVERDRIVE |
| **Kaiju** | 💎 500 | Empieza con Dash ancho y Explosivo (¡BULLDOZER!), pero x0.7 puntos. | 🦖 **RUGIDO** (30 s): Limpia los 3 carriles por delante y atrae todas las monedas. | RUGIDO te da 1 escudo |
| **Raptor** | 💎 400 | Nerviosa: cambia de carril un 20% más rápido y su DASH recarga antes. | 🔫 **LÁSER** (6 s): Dispara por tu carril y rompe el primer obstáculo (o daña al jefe). | Dispara en los 3 carriles |
| **Comet** | 💎 650 | Cazatesoros: cada moneda vale +1 y el imán viene de serie, pero el OVERDRIVE carga un 20% más lento. | 🪝 **GANCHO** (10 s): Te lanza al carril del extremo opuesto al instante. | El GANCHO arrasa lo que tienes delante |
| **Manta** | 💎 800 | Planea: ventana de near-miss algo mayor y +20% de invulnerabilidad tras un golpe. | 🫧 **BURBUJA** (20 s): 5 s dentro de una burbuja que absorbe el próximo golpe. | Al estallar, la BURBUJA arrasa lo cercano |
| **Spectra** | 💎 950 | Rayo: cambia de carril un 15% más rápido y puntúa x1.1, pero su DASH recarga más lento. | ⚡ **SALTO CORTO** (12 s): Te teletransporta 35 m adelante (no con un jefe delante). | Al aparecer, rompes lo que tienes delante |
| **Titán** | 💎 1100 | Fortaleza: empieza con 1 escudo y más invulnerabilidad tras un golpe, pero x0.85 puntos. | 🔨 **MARTILLO** (16 s): Rompe todo lo que hay en tu carril hasta 60 m (y golpea al jefe). | El MARTILLO golpea los 3 carriles |
| **Halcón** | 💎 1300 | Ligera: el DASH recarga un 10% antes, pero x0.95 puntos. | 🔰 **ESCUDO DE ENERGÍA** (32 s): +1 escudo (si ya estás al máximo, 20 🪙). | Al activarla, una onda rompe lo cercano |
| **Quimera** | 💎 1500 | Codiciosa: +20% de puntos, pero el DASH recarga un 15% más lento. | 🌀 **CAOS** (22 s): Arrasa lo que tienes delante (40 m) y cada pieza te da 5 🪙. | CAOS atrae todas las monedas de la pista |
| **Centella** | 🏆 RUNNER: llega al tramo 12 en una partida del runner | La del Runner: cambia de carril un 12% más rápido, ventana de near-miss algo mayor y x1.08 puntos. | ☄️ **ESTELA** (15 s): Acelerón: 1 s intocable arrasando lo de delante y +6% de overdrive. | La ESTELA te da 1 escudo |
| **Gladiador** | 🏆 ARENA: gana en 2 mapas distintos de la arena | La de la Arena: empieza con 1 escudo y aguanta más tras un golpe. | 🌋 **TERREMOTO** (22 s): Sacude la pista: rompe los 3 carriles por delante y cada pieza da 3 🪙. | El TERREMOTO atrae todas las monedas de la pista |
| **Carroñero** | 🏆 PECIOS: supera las 9 plantas de pecios | La de Pecios: cada moneda vale +1 y su DASH recarga un 10% antes. | ♻️ **DESGUACE** (19 s): Convierte lo que tienes delante (30 m) en monedas y las atrae todas. | El DESGUACE carga un 15% de overdrive |
| **Errante** | 📖 historia de la Galaxia | La nave de La Señal: +10% en todo lo que importa (agilidad, OVERDRIVE y puntos). | 🕳️ **SINGULARIDAD** (28 s): Un agujero negro arrasa 50 m en los 3 carriles y atrae las monedas. | La SINGULARIDAD te da 1 escudo |
<!-- CARDS:END -->

#### Ajustes del menú
**🎵 Música synthwave**, sintetizada al momento sin archivos: cada juego (y el menú) tiene su canción, con acordes, arpegios, bajo con *sidechain*, melodía, eco y reverb, y partes que cambian (intro, verso, estribillo, puente). Sube con la acción: el combo y los jefes en el Runner, los piratas cerca en la Galaxia, el tiempo y los jefes en la Arena, y las puertas cerradas en Pecios. Con OVERDRIVE, la melodía sube una octava.

En **⚙️ Ajustes** (arriba a la derecha del menú, y también desde la **pausa** de cualquier partida): 🔊 sonido, con volumen aparte de 🎵 música y 💥 efectos · 📳 vibración · ✨ efectos intensos (shake, flashes y, en la Galaxia, los brillos con desenfoque: apagarlo ahorra batería en móviles modestos) · **Aa** textos en pantalla: normal o mínimo · y para la Galaxia: sensibilidad, invertir el eje vertical y nivelación automática.

</details>

<details>
<summary><b>🌌 GALAXIA</b></summary>

Un juego de naves en **3D**, con la cámara detrás de tu nave, en una galaxia que se explora a tu ritmo.
- **Vuelo libre:** la nave gira en **sus propios ejes**, así que puedes dar **rizos completos**, volar boca abajo y alabear.
  - **Joystick** donde apoyes el dedo: arriba/abajo = cabeceo sin tope, a los lados = giro.
  - **↺ ↻** para alabear sobre ti misma. Si activas la **nivelación automática** en Ajustes (viene apagada), el ala vuelve sola a la horizontal.
  - **Palanca MOTOR** (izquierda): de **marcha atrás** (−40%) a **parado** y **a tope**. ⏩ da un impulso aparte.
    - Tiene una **muesca en el 0** (la raya verde): cerca del 0 se engancha en **PARADO**, vibra al llegar y no se escapa sin querer.
    - La nave **frena suave** en unas décimas.
    - Con el teclado, R/F se paran en el 0 hasta que sueltas la tecla.
  - **🎒 Panel de vuelo** (botón bajo el mapa, o **I**), que pausa la partida:
    - **inventario:** bodega con su valor aquí, materiales, misiles, equipo montado y mejoras;
    - **misiones activas:** capítulo de la historia, caza, misiones de las estaciones (con su progreso, a cuántos saltos están y ✕ para abandonar), el suceso del sistema y la liberación.
  - 🔫 dispara, con autoapuntado suave hacia lo que tengas delante.
  - En teclado: **WASD**/flechas = cabeceo y giro, **Q/E** = alabeo, **R/F** = acelerador, espacio = disparar, Shift = impulso.
  - Sensibilidad y eje vertical invertido, en ⚙️ Ajustes.
- **Sistema ORIGEN:** un sol (no te acerques demasiado), 3 planetas, un cinturón de asteroides y una estación que gira.
- **Espectáculo:** nebulosas de fondo con el color de cada estrella, planetas con atmósfera, bandas de nubes y lado nocturno, estela 3D con el color de tu motor, explosiones con onda expansiva, chispas al impactar y el escudo que brilla al recibir.
- **Combate:**
  - **🔥 RACHA:** cada baja seguida la sube (x1 → x20) y cada pirata paga más (hasta ×2,2). Caduca a los 5 s sin bajas y se rompe si te dan en el casco. Al abatir al último pirata del sistema, cámara lenta y **SISTEMA DESPEJADO**.
  - **⚡ SOBRECARGA:** se carga con bajas, con las balas que te pasan **rozando** y con los esquives perfectos. Suéltala con el botón ⚡ (o **V**): 6 s sin calor, daño ×1,5 y cadencia ×1,4.
  - **🌡️ Calor con ventilación:** el láser se sobrecalienta disparando sin parar (el equipo fabricado también calienta). Sobrecalentado, **vuelve a pulsar** cuando el calor pase por la franja azul y se enfría al momento; fuera de ella, se atasca.
  - **Puntería:** el autoapuntado es más estrecho y dispara a donde **va** a estar el blanco. Los piratas que huyen pierden créditos por el camino: perseguirlos paga.
  - **🚀 Misiles teledirigidos** (mejora *Misiles*): mantén un enemigo en el visor hasta que ponga **FIJADO** y dispara. La munición se recarga al atracar. En teclado: **M**.
  - **🌀 Tonel** (doble toque o **X**): una vuelta de campana hacia un lado, invulnerable solo al **principio** del giro. Si una bala o un misil llega justo entonces: **ESQUIVE PERFECTO** (cámara lenta, racha y sobrecarga). Encadenar toneles cansa: cada uno tarda más en volver.
  - **Enemigos con táctica:** cada tipo pelea a su manera:
    - **cazas:** pasadas de justa con ráfagas de 3 tiros;
    - **interceptores:** entran por un costado, en pareja;
    - **drones:** el enjambre te rodea y se lanza de uno en uno;
    - **bombarderos:** se quedan a distancia de misil y se apartan si te acercas;
    - **escuadrillas:** un líder con sus alas en V; si cae el líder, las alas se dispersan.

    Todos apuntan a donde vas a estar. Aparecen más tipos al alejarte de ORIGEN.
  - **📡 Alerta y radio:** los piratas patrullan su zona y no te ven hasta que te acercas o les disparas. El primero que te ve **pide refuerzos**: si no lo abates en 20 s, llegan dos más.
  - **Lejos de ORIGEN (peligro 4+):** el **🧲 Inhibidor** anula tu impulso y tu salto mientras estés en su campo morado; el **Acechador** es invisible hasta que está encima (o dispara).
  - **🏴‍☠️ Bases piratas** con 4 torretas: destruirlas da un gran botín de créditos.
- **🌠 Velocidad de viaje:** con el motor a tope, sin virar fuerte y sin enemigos cerca, la nave acelera poco a poco hasta **×4**. Se sale sola al llegar al destino, a la estación o al cinturón, y también si aparece un enemigo, un contacto o un Inhibidor.
- **📡 Contactos en ruta:** fuera de la zona segura, cada 25–40 s sale algo en el radar:
  - 🆘 **llamada de auxilio** (a veces, una trampa);
  - 🏃 **contrabandista** que huye con su carga: derríbalo antes de que escape;
  - 💠 **anillos de carrera** contrarreloj (todos seguidos: premio ×1,5);
  - ⚡ **tormenta iónica:** dentro no hay escudo, pero hay materia oscura;
  - 🪤 **emboscada** desde el cinturón;
  - 📦 **contenedor a la deriva** con guardianes.
- **⚠️ Interdicción:** con ⭐⭐⭐ o más, los piratas te pueden sacar del hiperespacio. Minijuego: **mantén tu mira dentro del punto de escape** (⏩ te da un empujón); si te enganchan, llegas con el casco tocado, menos carga y cazadores pegados.
- **Sucesos al llegar a un sistema** (con aviso):
  - ☄️ **lluvia de meteoritos**: minería rápida, el doble de mineral, pero duelen;
  - 🆘 **cápsula de rescate**: llévala a la estación (créditos);
  - 🚚 **convoy mercante**: alcánzalo y te compra la carga a +40%;
  - 🌀 **agujero de gusano**: un atajo a un sistema al azar;
  - 🏴‍☠️ **asalto a una base pirata**.
- **🏳️ Facciones y territorio:** cada sistema tiene dueño (el anillo de color en el mapa):
  - **⛏️ Liga Minera**, **☀️ Coalición Solar** o **☠️ Piratas del Vacío** (lo más lejano);
  - en los sistemas **piratas** su estación no te deja atracar y hay una **base pirata**. **Libéralos** destruyendo la base y 4 piratas: pasan a la facción con la que te llevas mejor y el mapa cambia de color ("liberados x/12");
  - a veces los piratas contraatacan: **⚔️ ASEDIO**, defiende la estación;
  - **reputación** con cada facción (sus misiones, cazar piratas, liberar). Como **Amigo** o **Aliado** te pagan más el mineral, el taller y la reparación salen más baratos, y su **tienda de facción** vende pinturas y motores exclusivos con créditos.
- **🎯 SE BUSCA:** en cada estación hay carteles con **piratas con nombre** ("Vex el Rojo"), con nivel, un rasgo (escurridizo, blindado, enjambre o artillero) y recompensa.
  - Acepta una caza y la brújula te lleva hasta él. **Se mueve** de sistema cada pocos saltos.
  - Si te destruye, **sube de nivel** y su recompensa también.
- **🔧 Fabricación:** los piratas, bases, jefes y descubrimientos sueltan **materiales**:
  - 🔩 chatarra, 🔌 circuitos, ⚛️ núcleos y 🗿 artefactos.

  En el taller de cada estación, con **créditos y materiales**, se fabrican y se montan en **2 huecos de arma y 2 de módulo** (también desde la pestaña GALAXIA del hangar):
  - **armas:** láser doble, metralla, cañón de plasma y torreta automática;
  - **módulos:** escudo reactivo, imán grande, motor de curvatura, bodega extra y lanzamisiles rápido.
- **📖 Historia LA SEÑAL:** 8 capítulos con diálogos (la Dra. Ilen, el capataz Brak, la propia Señal…) que te llevan de ORIGEN al sistema más lejano.
  - Por el camino: balizas, una entrega, una **elección de facción**, una emboscada, **el Heraldo** y una base pirata.
  - Al final, el jefe **🌑 El Devorador de Estrellas**, en 3 fases:
    1. sus tres ojos lo hacen invulnerable;
    2. destruidos los ojos, el núcleo queda al descubierto, con drones y misiles;
    3. FURIA, con anillos de balas.
  - El premio: la nave **Errante**, para todos los modos.
  - Los capítulos se ven en el ATLAS.
  - **Acto II · El Enjambre** (8 capítulos más, en otros sistemas): sin el Devorador, su colmena despierta con una **Reina**. Llega **Vex**, un pirata desertor, y decides quién lo protege.
    - Objetivos nuevos: **vender** mineral en un sistema (cuenta por unidades) y **escanear** una baliza corrupta (5 s a su lado).
    - Jefe **🐝 La Reina del Enjambre**: pone drones y, mientras la protejan 3, su escudo lo aguanta todo. Abate a sus hijas y ataca antes de que las reponga.
    - Premio: 8.000 💰, 3 núcleos y el logro **La Reina caída** (con su estilo exclusivo).
  - **Acto III · El Origen** (8 capítulos): la Señal no era una víctima. Vuelven Ilen, Brak y Vex; el **Heraldo renacido** (con el doble de vida) y el jefe final **🌑 El Devorador Primordial**, con 4 ojos, más vida y dos anillos de balas en la furia.
    - Premio: 15.000 💰, el logro **Origen** y el chasis **🌌 Errante Mk II** (solo por la historia; en el astillero aparece como «📖 Acto III» hasta ganarlo): lo mejor de todos los chasis, 3 + 3 huecos.
  - **📜 La Crónica** (sin fin): tras el Acto III siguen capítulos generados: balizas, escaneos, entregas, ventas, cazas y bases por toda la galaxia, cada vez más duros y mejor pagados. Cada 5, un jefe (ecos del Heraldo y de la Reina, más fuertes en cada vuelta). Logro **Cronista** por 10.
  - El HUD y el panel 🎒 dicen dónde vas: «Acto II · 3/8» o «Crónica #12».
- **🪐 ORBITAR planetas:** al acercarte a uno aparece ORBITAR. Cada planeta tiene nombre, tipo e historia; el primer sobrevuelo paga y cada uno compra un mineral a ×1,5.
- **Minar:** dispara a los asteroides. Los grandes se parten en dos y sueltan mineral, que el imán lleva a tu bodega.
- **Estación:** al acercarte aparece 🛰️ ATRACAR. Dentro:
  - vendes el mineral;
  - mejoras **motor, láser, escudo, bodega, salto y misiles** (5 niveles cada uno);
  - reparas el casco.
- **30 sistemas** unidos por **puertas de salto**: crúzalas y llegas al vecino, con un túnel de hiperespacio. El **peligro** crece con la distancia a ORIGEN, y el mineral también vale más (hierro, cristal, plasma, materia oscura). La mejora **Salto** te deja llegar más lejos.
- **🗺️ Mapa galáctico:** ves lo visitado y sus vecinos (lo demás es niebla). Toca un sistema y **traza la ruta**: la brújula te guía de puerta en puerta.
- **Piratas:** atacan en pasadas, esquivan y huyen con poca vida. Llevan corchetes rojos para verlos siempre, y sueltan 💰. En los sistemas más peligrosos hay **jefes piratas**. Tu láser se **sobrecalienta** si no paras.
- **Comercio:** cada estación paga distinto. Compra barato el mineral local y véndelo donde lo paguen más.
  - **📈 Escasez:** cada pocos saltos, una estación paga un mineral **al doble** durante 6 saltos. Sale en las NOTICIAS y en el mercado.
  - **Mercado vivo:** cada estación paga las 15 primeras unidades de un mineral a precio completo. A partir de ahí, cada una baja un 2% (hasta −60%, la estación muestra "📉 −34%"). El precio se recupera mientras vuelas. Vaciar la bodega siempre en el mismo sitio sale caro; repartir entre sistemas, no.
- **Mantenimiento:**
  - **peaje** en cada puerta de salto (25 + 15 × el peligro del destino; si no te llega, te lo perdonan);
  - **recargar misiles** cuesta 40 💰 cada uno, en los Suministros de las estaciones;
  - reparar cuesta más.
- **🚀 Astillero** (en cualquier estación): **chasis espaciales** que se compran con créditos y se cambian cuando quieras. Tu nave del hangar conserva su aspecto; el chasis cambia stats, huecos y tamaño.
  - **Explorador** (el tuyo);
  - **Carguero** (11K): bodega ×2,2, lento;
  - **Interceptor** (16,5K): +30% velocidad y giro, frágil, 3 armas;
  - **Acorazado** (30K): casco y escudo ×1,7, 3 + 3 huecos;
  - **Corsario** (45K): +4 misiles, fija antes, impulso rapidísimo.
- **Mejoras sin techo:** cada mejora de la nave sigue del nivel 5 al **Mk 10** (◆ naranja). Cada Mk es más caro y pide materiales, y rinde la mitad que un nivel normal. El **Salto** Mk 6+ abarata los peajes.
- **Equipo con niveles:** cada pieza fabricada sube de nivel 1 a 5 con créditos y materiales (+12% por nivel: más daño, más cadencia, más alcance…).
- **🗺️ Mapa galáctico:** el **color** de cada sistema es su peligro (0 verde → 6 morado) y el **anillo**, su facción (discontinuo = pirata). Alrededor, **insignias** de lo que tienes allí: 📖 historia, 📋 misión, 🎯 recompensa, ⚔️ ofensiva, 🐝 enjambre, 🏴‍☠️ base pirata, 🏗️ tu puesto, 🏠 tu base. La ruta va en amarillo con **flechas**, y abajo dice saltos y peaje. Toca un sistema para ver su ficha (facción, mineral, si puedes atracar y tus objetivos allí). **Pellizca** o usa ＋ － para acercar, arrastra para moverte, ⌖ para verlo todo y doble toque para centrarte. Las **capas** (Objetivos, Facciones, Sucesos, Peligro) se ocultan con un toque, y la **📘 Leyenda** lo explica todo.
- **⚡ La amenaza crece contigo:** los piratas se refuerzan según el **PODER** de tu nave (mejoras, Mk, chasis y equipo). Con la nave casi nueva no cambia nada; muy mejorada, hay más piratas, con más vida y más daño, y pagan más. Tu poder sale en el panel 🎒 y en el Hangar; la amenaza del sistema, con ▲ junto a su nombre.
  - **🚨 Nivel de búsqueda (⭐ hasta 5):** sube al abatir piratas, destruir bases, cobrar recompensas y defender sistemas; baja si saltas sin abatir a nadie. Con ⭐⭐ o más, al llegar a un sistema te pueden esperar **cazadores** (élites; con 4 ⭐, con su jefe). En las estaciones se puede **sobornar** para quitar una estrella.
  - **Élites** (nombre dorado) con un rasgo: 🛡️ Blindado (escudo que hay que romper y se recarga), ✚ Regenerador, 💥 Kamikaze (se lanza contra ti y explota) y 🎯 Francotirador (avisa con una línea roja antes del disparo).
  - **Enemigos nuevos:** la **Corbeta** (protege a los piratas cercanos: reciben la mitad de daño; líneas azules) y el **Minador** (siembra minas rojas: dispárales).
  - Logros **Enemigo público** y **Matagigantes**.
- **📰 Sucesos de la galaxia** (avanzan con cada salto; mira la pestaña **NOTICIAS** del panel 🎒 y el mapa):
  - **⚔️ Ofensivas piratas:** cada ~10 saltos atacan un sistema aliado que linda con los suyos. Tienes **5 saltos** para llegar y abatir a 6 piratas (con su comandante). Si lo salvas, buen premio y reputación; si no, **cae en manos piratas** hasta que lo liberes otra vez.
  - **🐝 Invasión del enjambre:** una colmena infecta un sistema y **se extiende** a un vecino cada 3 saltos (hasta 4). En un sistema infectado el mineral se paga a un 70 % y hay un **nido** amarillo: destrúyelo. Acabar con el último extermina la invasión (+4.000 💰).
  - Logros **Defensor** (5 ofensivas rechazadas) y **Exterminador**.
- **🏗️ Puestos avanzados:** en un sistema que **liberaste**, funda tu propia estación por **20K** (verde, con su nombre; 🏗️ en el mapa). Atraca en ella o en la del sistema para ampliarla con **módulos de 3 niveles** (6K–30K cada uno):
  - 🔧 **Taller**: fabricar y subir equipo allí sale un 20–40% más barato;
  - 📦 **Almacén**: guarda 100–300 de carga y materiales a salvo;
  - 📡 **Radar**: el mapa revela los sistemas a 2–4 saltos;
  - 🗼 **Torretas**: disparan solas a los piratas cercanos;
  - 🛒 **Mercado propio**: sus precios se recuperan 2–4 veces más rápido y pagan un 5–15% más.

  Logros: **Colono** (primer puesto) y **Gobernador** (un puesto con todo al nivel 3).
- **🛒 Suministros** (en las estaciones, hasta 5 de cada uno). En vuelo, con el botón **🧰** o las teclas **1–5**:
  - 🧰 kit de reparación (+40% de casco);
  - 🔋 escudo de emergencia;
  - 💣 minas (3 detrás de ti);
  - 🎈 señuelo (los piratas lo persiguen 6 s);
  - 🏠 baliza de retorno (a tu estación base).
- **Zona segura:** junto a las estaciones los piratas no entran, y tampoco se dispara: es **alto el fuego** (desde allí tus disparos no les hacen daño).
- **⚔️ INCURSIÓN DEL DÍA** (botón en cualquier estación): un sector sellado, el mismo para todos cada día, con **10 oleadas** cada vez más duras, jefes en la 5 y la 10, y un tipo de pirata protagonista. Cada baja puntúa más con la **racha** y en oleadas altas; acabar rápido da un extra. Las medallas **🥉 (4 oleadas), 🥈 (7) y 🥇 (10)** dan **💎 gemas** (una vez al día cada una) y la puntuación se paga en créditos. Morir allí no cuesta nada: solo termina la incursión.
- **Tablón de contratos** en cada estación (hasta 3 activos, pagan créditos). Cada contrato tiene nivel **★ / ★★ / ★★★**:
  - los altos traen condiciones: **⏱️ contrarreloj** (en N saltos) y **🛡️ sin daño en el casco**. Si fallas una, se pierde;
  - pagan **×2,5** y **×5**.

  Tipos:
  - 🎯 caza: elimina N piratas en un sistema;
  - 📦 entrega: lleva un paquete a otra estación;
  - 📡 exploración: escanea un punto de interés;
  - 🛡️ escolta: protege un carguero hasta una puerta mientras lo atacan incursores.

  La brújula te lleva de un objetivo al siguiente.
- **Descubrimientos y ATLAS:** cada sistema esconde anomalías, pecios, señales y planetas raros. Vuela cerca unos segundos para **escanearlos**: pagan, cuentan su historia y llenan el **ATLAS**. Con 3, 8 y 15 descubrimientos ganas mejoras únicas (Motor de curvatura, Blindaje alienígena, Ojo del oráculo).
- **⚖️ Dificultad** (Ajustes → Galaxia). Si te destruyen, te remolcan a tu estación base, y nunca pierdes las mejoras:
  - **🌙 Relajado:** el remolque es gratis y vuelves con la nave reparada; solo pierdes la carga;
  - **🚀 Piloto** (por defecto): pagas el remolque (15 % de tus créditos, con tope según el peligro) y vuelves con **medio casco**. Tu carga queda en tu **🪦 pecio**, donde caíste: recupéralo antes de **3 saltos** o lo saquean;
  - **☠️ Veterano:** como Piloto, con un remolque más caro; además pierdes un material de cada tipo y los piratas aguantan y pegan un 25 % más.
- **Riesgo y recompensa:**
  - **🏴‍☠️ Botín jugoso:** cuanto más vale tu carga, más fácil es que te embosquen al llegar a un sistema. ¿Vendes ya o arriesgas por el mejor precio?
  - **⭐ Prima de búsqueda:** cada estrella de búsqueda paga un 12 % más por cada pirata.
- Arriba siempre está el **siguiente paso** ("Vuelve a la estación a vender") y una flecha que te lleva hasta él.
- Un motor 3D propio sobre Canvas 2D, sin librerías: ~2 ms por fotograma en el móvil.

</details>

<details>
<summary><b>🏚️ PECIOS</b></summary>

El 4.º juego: **acción en 3D** dentro de pecios y estaciones abandonadas, con la **cámara detrás de tu nave** (como en la Galaxia, pero por salas con techo y paredes). Roguelite: cada partida, plantas nuevas.
- **Controles:** apoya el dedo donde quieras y deslízalo: **arriba avanzas, a los lados giras** (teclado: flechas o WASD). Tu nave **dispara sola** al enemigo más cercano que vea.
- **💨 Esquive** (botón, doble toque o Espacio): un acelerón intocable que además **salta los pozos**. **⚡ Habilidad** de tu nave (botón o E), con su versión para los pecios.
- **Salas:** ⚔️ combate (las puertas se cierran hasta limpiarla, y al limpiarla reparas 1 ❤️), 🎁 tesoro (el cofre pide 🗝️), ⚠️ trampas (pozos, minas y suelo eléctrico que se enciende a ratos), 🛒 tienda, ✨ altar (vida máxima o daño) y 🚪 salida con la escotilla ⬇️.
- **Enemigos, siempre avisan:** Dron (te persigue y embiste), Torreta (marca en rojo la línea del láser y dispara un instante después: apártate), Bomba (corre hacia ti, parpadea y estalla alrededor), Escudo (para lo que le llega de frente y gira despacio: rodéalo).
- **Más enemigos según bajas:** **Francotirador** (su mira te sigue y se fija un instante antes de disparar), **Invocador** (huye y llama drones: a por él primero), **Cargador** (golpea el suelo y suelta una onda en anillo: sáltala con 💨) y **Mina rodante** (rueda pegada a las paredes y estalla al tocarte).
- **Salas especiales:** 🌊 **Oleadas** (tres seguidas y un premio al final), ⏱️ **Desafío** (límpiala antes de que acabe el reloj y hay botín raro) y 🌀 **Laberinto** (pasillos y una llave al fondo).
- **9 plantas** en 3 ambientes: Pecio de carga, Estación médica y Reactor. Minimapa arriba a la derecha.
- **🔩 Piezas**, su moneda propia (solo de Pecios): si caes te llevas más cuanto más hondo llegaste; si sales, todas.
- **🎁 Botín con rareza** (<span>común · raro · épico · legendario</span>): **arma** (🔱 Abanico, 🗡️ Perforador, 🪃 Rebote, 💥 Estallido, 🔥 Ráfaga, ⚡ Arco que salta entre enemigos, 🌀 Órbita de orbes que giran a tu alrededor: cambian tu disparo), **blindaje** (vida máxima y, los buenos, escudo al entrar en cada sala) y **2 módulos** (🩸 Sanguijuela, 🗝️ Llavero, 🔍 Escáner, 🧲 Imán, 💨 Reflejos, 🔋 Sobrecarga, 🪞 Espejo que devuelve golpes, 👻 Señuelo al esquivar, 💰 Avaricia: más 🔩 por una vida menos). Caen de enemigos, cofres y mímicos; al tocarlos ves **lo nuevo frente a lo que llevas** y eliges (lo que sueltas queda en el suelo). Más hondo, mejor botín.
- **🎒 Mochila** (hasta 3 de cada, con su botón): 🧰 Kit de reparación, 📡 Pulso EMP (aturde a toda la sala) y 🌀 Teletransporte (a la entrada de la planta).
- **Sensación:** chispas y retroceso en cada impacto, un instante congelado (*hitstop*) y golpe de cámara al tumbar élites, mímicos y jefes, un sonido por arma, y **música propia** para cada ambientación (carga, médica, reactor) que se acelera con las puertas cerradas y cambia en la sala del jefe. El **minimapa** marca pasillos, salas por descubrir (?) y la sala actual (en rojo si está cerrada).
- **Sinergias:** algunos objetos (raros o mejores) son de un **set**: con 2 y 3 piezas puestas ganan un extra (🔩 **Chatarrero**: más 🔩 y una llave por planta · 🎯 **Cazador**: más daño y cadencia · 🗿 **Coloso**: más vida y escudo). Los legendarios pueden ser **★ únicos**, con efecto propio: **Corazón del Reactor** (tus balas queman), **Ancla** (los pozos no te tragan) y **Llave maestra** (cofres sin llave). La pausa muestra los sets activos.
- **Explorar:** algunos cofres son **😈 mímicos** (muerden y cierran la sala, pero sueltan buen botín; el 🔍 Escáner los delata). Las **paredes agrietadas** esconden una **💎 sala oculta**: embístelas con 💨. En las salas de trampas, el **🔌 interruptor** apaga el suelo eléctrico. La tienda vende consumibles y la 📦 caja misteriosa; el altar ofrece también un 🩸 **pacto** (−1 de vida máxima por un objeto épico o mejor).
- **🔐 Bóveda** (150 🔩, para siempre): al acabar una partida guardas 1 objeto y empiezas la siguiente con él puesto.
- **♻️ Chatarrero** (en el taller): cambia 50 🔩 que te sobren por 100 🪙 para el Runner y la Arena.
- Cada partida da también **💎 gemas y XP de rango**, como los otros juegos (más cuanto más hondo llegues y más jefes venzas).
- **💀 Jefes cada 3 plantas** (guardan la salida; la escotilla aparece al vencerlos), con **fase 2** a media vida:
  - planta 3, **Guardián de carga**: marca una franja y embiste; si se estrella contra la pared queda aturdido y recibe el doble (en fase 2, más a menudo y con drones de apoyo);
  - planta 6, **Enjambre médico**: la reina se cura mientras vivan sus nodos (rayos verdes); a media vida se divide;
  - planta 9, **Núcleo del reactor**: marca casillas en rojo (anillos, cruz o alrededor de ti) y al momento arden; en fase 2 electrifica el suelo.
- **Élites** (👑 y anillo dorado) con un rasgo: ⚡ rápido, 🛡️ blindado (doble vida), ✚ regenerador o 💥 explosivo al morir. Sueltan más botín y 🔩.
- **Sucesos de planta** (a veces, desde la planta 2): 🔦 **apagón** (solo ves cerca de tu nave), 👾 **invasión** (más enemigos y más 🔩), 🪐 **gravedad baja** (derrapas y el esquive llega más lejos) y 💰 **fiebre del oro** (🔩 dobles).
- **♾️ Modo sin fin**: al superar la planta 9 eliges **salir** con todas las 🔩 o **seguir**: ya cuenta como victoria, no pierdes 🔩 al caer y los jefes vuelven cada 3 plantas, más duros, y una vuelta sí y otra no son **jefes nuevos**: la **Excavadora** (se hunde y sale bajo tus pies), el **Fantasma de la estación** (invisible salvo cuando ataca) y **Fusión** (dos núcleos que reviven si no caen casi a la vez). El récord cuenta la planta más honda.
- **🛠️ Taller de Pecios** (con 🔩, para siempre): Casco reforzado (+vida), Llavero (empiezas con llaves), Mochila (un kit al empezar y caben 4 de cada), Olfato (más y mejor botín) y Calibración (+daño).
- **Logros**: Desguace (primer jefe), Fondo del pecio (supera la 9), Pieza de museo (un legendario), Barrendero (50 salas) y Sin fondo (planta 15). Y misiones diarias de Pecios.

</details>

<details>
<summary><b>⚔️ ARENA</b></summary>

Un juego distinto dentro de OVERDRIVE, al estilo *survivors*.
- **Vista cenital:** te mueves libre (arrastra el dedo como un joystick, o WASD/flechas) y **tu nave dispara sola**.
- **Oleadas cada vez más grandes** de 9 tipos de enemigo: el Embestidor avisa con una línea antes de cargar, el Divisor se parte en dos al morir… El enjambre llega ya a los 0:15. Un **élite** por minuto suelta un cofre con una mejora gratis.
  - **desde el minuto 5:** el 🛡️ **Escudero** (los de su alrededor, dentro de su anillo azul, reciben la mitad de daño: ve primero a por él), el 🎯 **Francotirador** (se queda lejos, apunta con una línea roja y dispara fuerte) y el **Nido** (lento y duro, suelta fragmentos sin parar);
  - **sucesos de partida** cada ~2 min, durante 20 s: 💰 **fiebre del oro** (gemas dobles), 🔥 **frenesí** (muchos más enemigos, más XP) y 🌑 **eclipse** (casi no se ve).
- **Subes de nivel cada pocos segundos** y eliges 1 de 3 mejoras:
  - hasta 4 armas (Blásteres, Escopeta, Lanza, Pulso, Lanzallamas, Misiles, Orbes);
  - hasta 4 pasivas, cada una de 5 niveles;
  - un arma al máximo con su pasiva **evoluciona**: Tormenta, Supernova, Infierno…
  - armas nuevas: 🔌 **Arco** (salta de enemigo en enemigo), 🎯 **Mortero** (cae donde hay más), y en el arsenal 🪚 **Sierras** (rebotan en los bordes y trituran) y 🛸 **Dron** (te siguen y disparan solos);
  - pasivas nuevas: 🗡️ **Crítico** (daño doble a veces), ➕ **Cantidad** (más proyectiles), ⏳ **Duración** y 🍀 **Suerte** (a veces 4 ofertas y cofres dobles);
  - y sus evoluciones: Red eléctrica, Bombardeo, Trituradora y Escuadrón;
- **Cada nave empieza con su arma**, y su habilidad ⚡ funciona en la arena: tiempo bala, embestida, fase, onda, empuje, rayo, salto. Doble toque = DASH.
- **4 mapas** (la tarjeta ARENA abre la elección; cada uno con récord y victorias):
  - ▦ **Rejilla**: abierta, la de siempre;
  - ☄️ **Cinturón** (sobrevive 5:00): cerrado, con rocas que paran naves y balas (las tuyas y las suyas);
  - 🔥 **Forja** (derrota a un jefe): charcos de lava que queman; cada 20 s un **pulso** los agranda (avisa antes);
  - 🕳️ **Vacío** (gana una vez): cerrado, con 2 agujeros negros que atraen a todos y aplastan a los enemigos.
- **Sobrevive 10:00.** En el 5:00 y el 10:00 llega el jefe de ese mapa, y un **anillo de energía** cierra el combate hasta que cae. Cada jefe tiene sus ataques y una **FASE 2** a media vida:
  - **Coloso**: embiste avisando con una línea, anillos y abanicos de balas;
  - **La Colmena**: pone crías; con 4 vivas, su **escudo** lo para todo;
  - **Tejedora**: láseres que giran (finos un momento antes de quemar);
  - **Núcleo**: espirales de balas que cambian de sentido;
  - **Devorador**: te atrae (el DASH te suelta) y siembra minas.
- **♾️ Modo SIN FIN:** al vencer al jefe final eliges **SEGUIR** o cobrar. Si sigues, llega otro jefe cada 3:00 (de todos los mapas, cada vez más fuerte) y caer cuenta como victoria. Logros **Sin fin** (15:00) y **Conquistador** (gana en los 4 mapas).
- **🛠️ Taller de la Arena** (Tienda → Talentos, con 🪙): mejoras permanentes de 5 niveles: Casco reforzado (vida), Munición pesada (daño), Propulsores, Imán, Estudio (XP), y dos que cambian el juego al subir de nivel:
  - 🎲 **Cambios**: vuelve a sacar las 3 ofertas;
  - 🚫 **Vetos**: elige una mejora que no quieres volver a ver en esa partida.
- Gemas, 🪙 y XP para el hangar, la tienda y el rango (la pantalla final dice cuántas de cada). Récord, logros y misiones propias.

</details>

<details>
<summary><b>🚀 Hangar, tienda, rango, logros y misiones</b></summary>

#### ⚡ Habilidades y hangar

- **Cada nave tiene una habilidad activa propia.** Se lanza con el botón ⚡ (abajo a la derecha) o con **E**/**Q** en el teclado. Tiene un tiempo de recarga, que se ve en el anillo del botón, y **cada near-miss lo recorta 0,15 s**.
- **Árbol de mejoras por nave** en el hangar (pestaña MEJORAS): 3 ramas de **5 niveles** que se compran con gemas, en orden.
  - 🛡️ **BLINDAJE:** escudo inicial, más invulnerabilidad, ÚLTIMO ALIENTO, SEGURO de combo y ÚLTIMO ALIENTO doble.
  - ⚙️ **MOTOR:** agilidad, una carga extra de DASH, más OVERDRIVE, DASH que recarga antes y aún más agilidad.
  - **La rama de la habilidad:** recarga, duración y, en el nivel 3, una **mutación** que cambia cómo funciona; los niveles 4 y 5 dan potencia.
  - **★ MAESTRÍA:** con las 3 ramas completas: +10% de puntos, habilidad más fuerte y la **pintura de maestro** exclusiva de la nave.
  - **Ficha antes de comprar:** tocar un nodo muestra las 6 barras antes → después y lo que cambia la habilidad; se paga con MEJORAR.
  - **↺ Reiniciar árbol:** devuelve todas las gemas de esa nave (gratis la primera vez, luego 💎 50).
- **Ficha de cada nave:** 6 barras (velocidad, agilidad, DASH, overdrive, defensa y puntos), calculadas con las reglas reales del juego y comparadas con tu nave equipada (▲ mejor, ▼ peor).
- **Hangar por pestañas:** NAVE (ficha y compra), MEJORAS (árbol), ESTILO (personalización) y **GALAXIA**.
  - **GALAXIA:** cómo vuela cada nave en la Galaxia (cada una tiene su perfil: el Titán aguanta más, la Spectra corre más…) y las mejoras de la nave espacial, compradas con créditos sin salir del hangar.
  - La cabecera con el carrusel y la **vista 3D queda fija**: ves la nave mientras la mejoras o la personalizas.
  - Un puntito avisa de qué pestaña tiene algo que ya puedes comprar.
- **Vista 3D:** la nave gira en el hangar (arrástrala para girarla) con su pintura, su emblema y su estela; al comprar una mejora destella y da una vuelta.
- **Vista 3D libre:** arrastra la nave en cualquier dirección (con inercia), pellizca para acercar y toca dos veces para volver.
- **ESTILO:** probar varias cosas a la vez y **COMPRAR TODO**, 3 **looks** guardados por nave, copiar el look a otra nave, 🎲 aleatorio y ↺ de serie. Filtro TODO · MÍO · POR CONSEGUIR, e iconos con el efecto real (diseños, cabinas, estelas y explosiones). Al probar, nada cambia de sitio.
- **🏛️ EXPOSICIÓN:** tu nave a pantalla completa sobre una plataforma giratoria, con focos y reflejo, y giro libre. **✈️ VUELO** la pone a volar, disparando con su color, con su estela y su explosión. **COMPARAR** la pone junto a la equipada, **SOLO MÍAS** se salta las que no tienes, y desde ahí puedes **equiparla o comprarla**.
- **Nombre propio:** ✏️ en la ficha. Se ve en el hangar, la exposición y la estación de la Galaxia.
- **Personalización por nave:** cada nave lleva su propia **pintura, color del motor, estela, aura, color de disparo, explosión y emblema**.
  - Lo que compras con gemas vale **solo para esa nave**. Lo que da el rango o un logro vale para todas.
  - **Exclusivos** que se ganan usando la nave: 2 pinturas (30 tramos y 5 jefes con ella) y su **insignia**, la silueta de la propia nave (20 partidas).
  - **Pruébalo antes de comprar:** tocar cualquier objeto lo pone en la vista 3D. La explosión estalla y la nave se vuelve a montar.
  - **Emblema a tu gusto:** en las dos alas, en una sola o en la cola, y en el color que quieras (gratis). Siempre cabe dentro de su cara: se centra en el incentro del triángulo y se recorta a su contorno.
  - **Pinturas con patrón** (Tigre a franjas, Dúo partida, Aurora en degradado), estelas de **Humo** y **Relámpago**, y explosiones **Agujero negro** y **Fuegos artificiales**.

#### 💰 Economía y 🛒 Tienda

Dos economías separadas (toca 💎 o 🪙 en el menú para verlo):

| Moneda | Juegos | Se gana | Se gasta |
|---|---|---|---|
| 🪙 **Monedas** | Runner y Arena | lo que **no gastas** en la tienda de cada partida, las bajas de la Arena y los cofres | **potenciadores**, **cofres estándar**, **maestría de cartas**, **talentos** de Runner y Arena |
| 💎 **Gemas** | Runner y Arena | partidas, campaña, misiones, rangos y logros | naves, árbol de mejoras, estilos, **cofres de élite**, **cartas nuevas**, **armas del arsenal** |
| 💰 **Créditos** | solo Galaxia | minería, comercio, misiones, cazas, bases e historia | nave espacial, taller de fabricación, reparaciones, tienda de facción y **talentos de la Galaxia** (en sus estaciones) |

En la **🛒 TIENDA** (barra inferior):
- **🎁 Cofres de suministros:** estándar (🪙 1.500) o de élite (💎 150). Cada uno trae 3 objetos con rareza (común, raro, épico, legendario): estilos que **aún no tienes** (nunca repetidos, incluidos exclusivos de cofre), potenciadores, maestrías de carta, monedas o gemas. **Épico garantizado** como mucho cada 10 cofres.
- **⚡ Potenciadores** (con 🪙): consumibles de un solo uso. Marca hasta 2 para tu próxima partida (Infinito, campaña, mutación o expedición; no en carreras):
  - 🛡️ escudo extra;
  - 🧲 imán;
  - 🚀 arranque en el tramo 3;
  - ❤️ **segunda vida**;
  - 📈 doble XP;
  - 🍀 carta rara al empezar.
- **🌟 Talentos:** mejoras permanentes, en orden, en tres árboles de 5 (Runner y Arena con 🪙 en la Tienda; Galaxia con 💰 en sus estaciones):
  - **Runner:** escudo inicial, carta inicial, 60 🪙 al empezar, tienda más barata y elegir entre 4 cartas;
  - **Arena:** vida, daño, alcance de XP, arma inicial a nivel 2 y Fénix (revivir);
  - **Galaxia:** bodega, misiles, mejor precio de venta, reparación a mitad y escudo.

  Las antiguas "mejoras globales" del hangar son ahora los dos primeros talentos del Runner (si ya las tenías, se conservan).
- **🔱 Arsenal de la Arena** (en Talentos): 4 armas nuevas que, una vez compradas, pueden salir al subir de nivel: Rayo gemelo, Relámpago, Minas y Bumerán, cada una con su evolución.
- **🃏 Mazo** (en Colección): **8 cartas nuevas** que se desbloquean con gemas (Turbo, Chatarrero, Fortuna, Aerodinámica, Trofeo, Mecánico, Parachoques y Tesoro) y **maestría** de 3 niveles para cada carta (con 🪙): cuanto más alta, más a menudo te sale. Los cofres también suben maestrías.
- **Más estilo:** grupos nuevos **🏁 Rayas** (de carreras, sobre el lomo) y **🪟 Cabina**, y más pinturas, motores y disparos.

#### 🏆 Rango, logros y colección

- **Rango de piloto (1-30):** cada partida da XP según distancia, near-miss, tramos, jefes y misiones. Cada rango nuevo da gemas.
- **99 logros** de bronce, plata y oro: de "100 near-miss" a "100 millones de puntos en una partida", pasando por cofres, talentos, maestrías y la Galaxia.
  - **Cada logro desbloquea un estilo exclusivo** con su nombre ("Pintura Leyenda", "Motor Cazajefes"…), que vale para **todas las naves**: los de oro dan pinturas con patrón; los de plata, rayas, motores o pinturas; y los de bronce, disparos, cabinas o motores. Además dan unas gemas (5/10/20 💎).
  - En **🏆 Logros** cada uno enseña su premio, y los conseguidos tienen **EQUIPAR** para ponértelo al momento.
  - Al desbloquear uno en plena partida se celebra en el momento, con el estilo que acabas de ganar.
- **Colección:** las cartas, sinergias y jefes que has visto. Lo que te falta aparece en silueta.

#### ✨ Prestigio

- Al llegar al **rango 30** aparece **PRESTIGIO** en el menú; pide confirmación con un segundo toque.
- Vuelves al rango 1, con **+5% de gemas para siempre** por cada nivel (hasta +50%), y los rangos se vuelven a pagar.
- **Lo desbloqueado por rango no se pierde.**
- **Premios exclusivos:**
  - prestigio 1: emblema *Laurel*;
  - prestigio 2: pintura *Arlequín*;
  - prestigio 3: estela *Prisma*;
  - prestigio 5: marco dorado en el hangar;
  - prestigio 10: explosión *Singularidad*;
  - en los demás niveles, 200 💎.
- No tiene límite.

#### 🎯 Misiones diarias

Cada día hay **3 misiones**, una fácil (+15 💎), una media (+25 💎) y una difícil (+40 💎). Son las mismas para todos y cambian a medianoche. Algunas se acumulan durante el día ("haz 60 near-miss") y otras hay que lograrlas en una sola partida ("llega a x50 de combo"). Al completar una en plena partida se celebra en el momento y las gemas se suman al instante. El progreso se ve en el menú y en la pantalla final.

</details>


<details>
<summary><b>🖼️ Galería</b></summary>

**🏁 Runner**

<img src="docs/gameplay.png" width="160" alt="Runner a x99 de combo"> <img src="docs/boss.png" width="160" alt="Runner: jefe El Censor"> <img src="docs/cards.png" width="160" alt="Runner: elección de cartas"> <img src="docs/race.png" width="160" alt="Carrera en cabeza contra rivales"> <img src="docs/campaign.png" width="160" alt="Mapa de la campaña"> <img src="docs/expedition.png" width="160" alt="Mapa de la Expedición"> <img src="docs/modifiers.png" width="160" alt="Modificadores">

**🌌 Galaxia**

<img src="docs/galaxy.png" width="160" alt="Galaxia en 3D"> <img src="docs/galaxy-map.png" width="160" alt="Mapa galáctico con media galaxia explorada">

**🏚️ Pecios**

<img src="docs/pecio.png" width="160" alt="Pecios: botín en una sala"> <img src="docs/pecio-loot.png" width="160" alt="Pecios: legendario único frente a lo que llevas"> <img src="docs/pecio-boss.png" width="160" alt="Pecios: el Núcleo del reactor"> <img src="docs/pecio-workshop.png" width="160" alt="Pecios: el taller">

**⚔️ Arena**

<img src="docs/arena.png" width="160" alt="Arena a nivel 17 con el Gladiador"> <img src="docs/arena-maps.png" width="160" alt="Arena: los 4 mapas">

**🚀 Hangar**

<img src="docs/hangar.png" width="160" alt="Hangar con las 4 naves exclusivas">

</details>

## Tecnología

| | |
|---|---|
| **Lenguaje** | JavaScript nativo con módulos ES, sin build ni transpilación. HTML y CSS a mano. |
| **Gráficos** | Canvas 2D. Un **motor 3D propio** (proyección, recorte contra el plano cercano, orden del pintor y niebla) para la Galaxia y Pecios. |
| **Arquitectura** | Las reglas de cada juego son **módulos puros** (sin DOM), separados del dibujo y de la interfaz: se testean en Node. Paso de simulación fijo (120 Hz) independiente de los FPS. |
| **Offline** | Service worker con la caché versionada por commit y recarga automática al actualizar. |
| **Calidad** | ESLint, tests unitarios con `node --test` y E2E con Playwright: bots que juegan partidas reales con semillas fijas, pruebas de diseño en varios tamaños de pantalla y de rendimiento por fotograma. |
| **CI/CD** | GitHub Actions: cada PR pasa lint + tests; al fusionar en `main` se despliega solo en GitHub Pages. |

```
js/
├─ main.js, state.js, input.js, ui.js, save.js   arranque, bucle, entrada, interfaz y guardado
├─ game.js, world.js, render.js                  RUNNER
├─ spaceGame.js, spaceRender.js, space3d.js      GALAXIA (y el motor 3D)
├─ pecio.js, pecioLoot.js, pecioGame.js,         PECIOS: reglas, botín, partida
│  pecioRender.js                                y dibujo 3D
├─ arena.js, arenaRender.js                      ARENA
└─ progress.js, missions.js, upgrades.js, …      progresión compartida
test/unit/   reglas puras (Node)        test/e2e/   el juego en el navegador (Playwright)
```

## 🛠️ Desarrollo

El juego no necesita build (HTML, CSS y JS nativos); Node solo hace falta para las herramientas.

```bash
npm ci
npx playwright install chromium
npm run serve
```

Con `npm run serve` el juego queda en http://localhost:8080.

| Comando | Qué hace |
|---|---|
| `npm test` | Lint + tests unitarios + E2E (un bot juega con semillas fijas y falla si la pista se vuelve imposible) |
| `npm run screenshots` | Regenera las capturas y el GIF de `docs/` |
| `npm run docs:cards` | Regenera las tablas de cartas, sinergias y naves de este README |

URL de desarrollo: `?nosw` desactiva la caché offline; `?debug` muestra los FPS y expone `G` y `D` en la consola; `?debug&seed=N` fija la pista.

**Flujo:** rama → PR (la CI tiene que pasar) → merge a `main` → despliegue automático en GitHub Pages, con la caché del service worker versionada por commit.

## Licencia

© 2026 **Alberto Hiram Saucedo Guajardo**. Todos los derechos reservados.

El código se publica solo para que se pueda ver. No se permite copiarlo, modificarlo, distribuirlo ni usarlo en otros proyectos sin permiso escrito del autor. Jugar en [ahiram1701.github.io/overdrive](https://ahiram1701.github.io/overdrive/) es libre. Los detalles están en [LICENSE](LICENSE).
