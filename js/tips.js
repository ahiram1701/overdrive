// PRIMEROS PASOS: consejos de la GUÍA la primera vez que pasa algo. Módulo puro.
// Cada consejo sale una sola vez (save.tips); en Ajustes se pueden volver a ver todos.
export const TIPS = {
  // al empezar cada juego por primera vez
  runner: [
    ['guia', '¡Bienvenido a OVERDRIVE! Corres solo: tú esquivas. Desliza (o ← →) para cambiar de carril.'],
    ['guia', 'Los colores dicen qué hacer: MAGENTA = cambia de carril · AMARILLO = salta (↑) · CIAN = deslízate (↓).'],
    ['guia', 'Doble toque = DASH: rompe lo que tengas delante. Y pasa ROZANDO los obstáculos: los near-miss llenan el OVERDRIVE.'],
  ],
  galaxy: [
    ['guia', 'Esto es la GALAXIA. Arrastra para girar la nave en todas direcciones y usa la palanca de la izquierda para acelerar o frenar (en 0 se para).'],
    ['guia', 'Dispara a los asteroides para minar. Con la bodega llena, vuelve a la estación: al acercarte sale 🛰️ ATRACAR para vender, mejorar y reparar.'],
    ['guia', 'El 🗺️ mapa te lleva a otros sistemas por sus puertas. En 🎒 tienes tu inventario, las misiones y las noticias de la galaxia.'],
  ],
  arena: [
    ['guia', 'La ARENA: arrastra para moverte (o WASD). Tu nave dispara sola al enemigo más cercano.'],
    ['guia', 'Recoge las gemas azules para subir de nivel y elegir mejoras. Un arma al máximo con su pasiva EVOLUCIONA.'],
    ['guia', 'Sobrevive 10:00: en el 5:00 y el 10:00 llega un jefe. Doble toque = DASH para salir de un apuro.'],
  ],
  // (con otro nombre que el de antes: quien ya vio el viejo, que explicaba otros mandos, ve este)
  pecioTwin: [
    ['guia', 'PECIOS: vuelas por dentro del pecio. El pulgar IZQUIERDO mueve y el DERECHO apunta y dispara (en el PC, WASD y el ratón).'],
    ['guia', '💨 ESQUIVE (o Espacio): un acelerón en el que nada te toca, y saltas los pozos. ⚡ es la habilidad de tu nave.'],
    ['guia', 'Mira sus avisos: la línea roja de la torreta es por donde va a disparar (apártate), la bomba parpadea antes de estallar y el Escudo para lo que le llega de frente: rodéalo. Limpia cada sala y busca la escotilla ⬇️.'],
  ],
  // DISPARO AUTOMÁTICO (Ajustes)
  pecio: [
    ['guia', 'PECIOS: vuelas por dentro del pecio. Apoya el dedo y deslízalo: arriba avanzas, a los lados giras. Tu nave dispara SOLA al enemigo más cercano que vea.'],
    ['guia', '💨 ESQUIVE (o Espacio): un acelerón en el que nada te toca, y saltas los pozos. ⚡ es la habilidad de tu nave.'],
    ['guia', 'Mira sus avisos: la línea roja de la torreta es por donde va a disparar (apártate), la bomba parpadea antes de estallar y el Escudo para lo que le llega de frente: rodéalo. Limpia cada sala y busca la escotilla ⬇️.'],
  ],
  // la primera vez que pasa algo
  boss: [['guia', '¡Un JEFE! Esquiva sus ataques (siempre deja un carril libre) y pasa por su NÚCLEO brillante para dañarlo. Con DASH, doble daño.']],
  arenaLevel: [['guia', '¡Subes de nivel! Elige una mejora: un arma nueva, subir una que tienes o una pasiva. Piensa en combinarlas para evolucionar.']],
  evolve: [['guia', '¡Evolución! Esa arma ya es mucho más potente. Cada arma evoluciona con una pasiva concreta: búscalas.']],
  dock: [['guia', 'Atracado. Vende la carga en el MERCADO (cuanto más vendas aquí, menos paga: prueba otras estaciones), mejora la nave y acepta misiones del tablón.']],
  pirate: [['guia', 'Sistema PIRATA: su estación no te deja atracar. Destruye su base y abate 4 piratas para liberarlo: será de tus aliados.']],
  expedition: [['guia', 'EXPEDICIÓN: elige tu ruta por el mapa, de abajo arriba. Si caes, se acaba; las cartas, escudos y monedas te acompañan todo el viaje.']],
  race: [['guia', 'CARRERA: llega primero. Aquí chocar no mata, pero frena. Con DASH u overdrive sacas a los rivales de la pista.']],
  campaign: [['guia', 'CAMPAÑA: cada nivel tiene META y 3 estrellas. Las pistas son siempre las mismas: apréndetelas.']],
  relic: [['guia', 'Una RELIQUIA: dura toda la expedición. Las ves arriba del mapa.']],
  galCombat: [
    ['guia', '¡Primera baja! Encadena bajas para la RACHA: cuanto más larga, más paga cada pirata. Si te dan en el casco, se rompe.'],
    ['guia', 'Cada baja carga la ⚡ SOBRECARGA (el % está en el botón); también las balas que te pasan ROZANDO, los misiles y hasta minar. Llena, tócala (o V): 6 s sin calor y con más daño. Lo cargado se guarda.'],
    ['guia', 'El tonel (doble toque) es invulnerable solo al empezar: hazlo justo cuando llega la bala para un ESQUIVE PERFECTO. Y si el láser se sobrecalienta, vuelve a pulsar cuando el calor pase por la franja azul.'],
  ],
  galRisk: [
    ['guia', 'Te han destruido. En dificultad PILOTO el remolque se paga y vuelves con medio casco: repara en la estación.'],
    ['guia', 'Tu carga quedó en tu 🪦 PECIO, donde caíste. Vuelve a por ella antes de 3 saltos o la saquearán. Si prefieres jugar tranquilo, en Ajustes → Galaxia puedes elegir RELAJADO.'],
  ],
  sector: [['guia', 'La galaxia NO tiene fin. Cerca del borde de un sector aparece el siguiente: cada anillo más lejos de Origen es más peligroso… y lo paga todo mejor.']],
  cruise: [['guia', 'VELOCIDAD DE VIAJE: con el motor a tope, en línea recta y sin enemigos cerca, tu nave acelera sola hasta ×4. Virar, un enemigo o llegar a tu destino la corta.']],
  interdict: [['guia', '¡INTERDICCIÓN! Como te buscan, los cazadores te arrastran fuera del salto. Arrastra el dedo (o WASD) para mantener tu mira dentro del círculo verde: dentro subes el ESCAPE, fuera sube su ENGANCHE. Las flechas rojas avisan de un tirón y ⏩ te da UN empujón. Si te enganchan, llegas dañado y con cazadores.']],
  worldEvent: [['guia', 'La galaxia está viva: ofensivas piratas y el enjambre avanzan con cada salto. Míralo en 🎒 → NOTICIAS.']],
};
export const TIP_KEYS = Object.keys(TIPS);
export const tipSeen = (save, id) => !!save.tips?.[id];
export function markTip(save, id) {
  save.tips = { ...(save.tips || {}), [id]: true };
}
export function resetTips(save) {
  save.tips = {};
}
