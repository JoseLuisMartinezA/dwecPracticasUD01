// Incluye este archivo después de haber cargado granja_animales.js

// === 1. Crear una oveja churra, ordeñarla dos veces, embarazarla, cambiar color, balar ===
const oveja1 = new Oveja("churra", 3.5, true);
console.log("Ordeño 1:", oveja1.ordeñar().toFixed(2) + "L");
console.log("Ordeño 2:", oveja1.ordeñar().toFixed(2) + "L");
oveja1.embarazada = true;
console.log("Ordeño embarazada:", oveja1.ordeñar().toFixed(2) + "L"); // debe ser 0
oveja1.color = "marrón";
oveja1.balar();
console.log(oveja1.toString());

// === 2. Conejo RGB, orejas abajo, lo achuchamos, ajustamos si no es achuchable ===
const conejo1 = new Conejo(["rojo", "verde", "azul"], "abajo");
conejo1.achuchar();
if (!conejo1.esAchuchable()) {
  conejo1.cariño = 90;
  conejo1.roedura = 100;
  conejo1.achuchar();
}
console.log(conejo1.toString());

// === 3. Gallina de 7 meses, pone huevos azul fosforito, controlamos ponibilidad ===
const gallina1 = new Gallina("azul fosforito", 7);
console.log("Índice ponibilidad inicial:", gallina1.indicePonibilidad().toFixed(4));
gallina1.ponerHuevo();
gallina1.ponerHuevo();
gallina1.ponerHuevo();
console.log("Índice ponibilidad tras 3 huevos:", gallina1.indicePonibilidad().toFixed(4));
gallina1.controlar();
console.log(gallina1.toString());

// === 4. Vaca negra, cuernos 0.1m, leche desnatada, ordeñar hasta que muja ===
const vaca1 = new Vaca(["negro"], 0.1, "desnatada");
let ordeños = 0;
while (ordeños < 10) {
  let litros = vaca1.ordeñar();
  console.log(`Ordeño ${ordeños + 1}: ${litros.toFixed(2)}L`);
  ordeños++;
}
console.log(vaca1.toString());

// === 5. Gallo azarqueliano canta varias veces ===
const gallo1 = new Gallo("azarqueliana");
gallo1.cantar();
setTimeout(() => gallo1.cantar(), 1000); // debería no cantar aún
setTimeout(() => gallo1.cantar(), 6000); // debería cantar
console.log(gallo1.toString());

// === 6. Mostrar todos los animales ===
console.log("TOSTRING de todos los animales:");
console.log(oveja1.toString());
console.log(conejo1.toString());
console.log(gallina1.toString());
console.log(vaca1.toString());
console.log(gallo1.toString());