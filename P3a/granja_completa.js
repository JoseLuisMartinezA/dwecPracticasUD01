// Este archivo debe usarse después de haber cargado granja_animales.js

// ===================
// 2.3 - Crear la granja
// ===================

const granja = {
  ovejas: [],
  conejos: [],
  gallinas: [],
  vacas: [],
  gallo: new Gallo("azarqueliana")
};

// ===================
// 2.4 - Inicializar cuadras
// ===================

function randomEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Inicializar ovejas
for (let i = 0; i < randomEntre(5, 10); i++) {
  const razas = ["merina", "churra", "latxa"];
  const oveja = new Oveja(razas[randomEntre(0, 2)], +(Math.random() * 5 + 1).toFixed(2), Math.random() < 0.5);
  oveja.color = Math.random() < 0.3 ? "marrón" : "blanco";
  granja.ovejas.push(oveja);
}

// Inicializar conejos
for (let i = 0; i < randomEntre(5, 10); i++) {
  const colores = ["blanco", "marrón", "negro"].filter(() => Math.random() < 0.5);
  const orejas = Math.random() < 0.5 ? "arriba" : "abajo";
  granja.conejos.push(new Conejo(colores, orejas));
}

// Inicializar gallinas
for (let i = 0; i < randomEntre(5, 10); i++) {
  const coloresHuevos = ["blanco", "marrón", "azul", "verde"];
  const edad = randomEntre(6, 24); // meses
  const gallina = new Gallina(coloresHuevos[randomEntre(0, 3)], edad);
  for (let j = 0; j < randomEntre(0, 10); j++) {
    gallina.ponerHuevo();
  }
  granja.gallinas.push(gallina);
}

// Inicializar vacas
for (let i = 0; i < randomEntre(5, 10); i++) {
  const colores = ["negro", "blanco", "marrón"].filter(() => Math.random() < 0.5);
  const cuernos = +(Math.random() * 1).toFixed(2);
  const tiposLeche = ["entera", "desnatada", "semidesnatada", "merengada"];
  const vaca = new Vaca(colores, cuernos, tiposLeche[randomEntre(0, 3)]);
  for (let j = 0; j < randomEntre(1, 5); j++) {
    vaca.ordeñar();
  }
  granja.vacas.push(vaca);
}

// Mostrar todos los animales
console.log("=== Granja completa ===");
for (const tipo in granja) {
  if (Array.isArray(granja[tipo])) {
    console.log(`-- ${tipo.toUpperCase()} --`);
    granja[tipo].forEach(a => console.log(a.toString()));
  } else {
    console.log(granja[tipo].toString());
  }
}

// ===================
// 2.5 - Selecciones con funciones lambda
// ===================

const mejorOveja = granja.ovejas.reduce((a, b) => a.maxLeche > b.maxLeche ? a : b);
const mejorConejo = granja.conejos.reduce((a, b) => a.indiceAchuchabilidad() > b.indiceAchuchabilidad() ? a : b);
const gallinaVieja = granja.gallinas.reduce((a, b) => a.edadMeses > b.edadMeses ? a : b);
const vacaConCuernosLargos = granja.vacas.reduce((a, b) => a.cuernos > b.cuernos ? a : b);

const AnimalesSelectos = [mejorOveja, mejorConejo, gallinaVieja, vacaConCuernosLargos];

// ===================
// 2.6 - Imprimir selectos con toString()
// ===================
console.log("=== Animales Selectos ===");
AnimalesSelectos.forEach(a => console.log(a.toString()));

// ===================
// 2.7 - Serializar a JSON
// ===================
const jsonSelectos = JSON.stringify(AnimalesSelectos, null, 2);
console.log("=== JSON de Animales Selectos ===");
console.log(jsonSelectos);