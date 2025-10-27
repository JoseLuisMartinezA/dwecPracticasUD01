// =======================
// Constructor de Oveja
// =======================
function Oveja(raza, maxLeche, esquilada = false) {
  this.raza = raza;
  this.color = "blanco";
  this.maxLeche = maxLeche;
  this.esquilada = esquilada;
  this.embarazada = false;
  this.totalLeche = 0;

  this.ordeñar = function () {
    if (this.embarazada) return 0;
    const cantidad = +(Math.random() * this.maxLeche).toFixed(2);
    this.totalLeche += cantidad;
    return cantidad;
  };

  this.balar = function () {
    console.log("Beeeee");
  };

  this.toString = function () {
    return `Oveja ${this.raza}, color: ${this.color}, leche total: ${this.totalLeche.toFixed(2)}L`;
  };
}

// =======================
// Constructor de Conejo
// =======================
function Conejo(colores, orejas) {
  this.colores = colores;
  this.orejas = orejas;
  this.cariño = Math.floor(Math.random() * 101);
  this.roedura = Math.floor(Math.random() * 100) + 1;

  this.indiceAchuchabilidad = function () {
    return this.cariño / this.roedura;
  };

  this.esAchuchable = function () {
    return this.indiceAchuchabilidad() > 0.5;
  };

  this.achuchar = function () {
    if (this.esAchuchable()) {
      console.log("¡Cariñitos!");
    } else {
      console.log("buffffff");
    }
  };

  this.toString = function () {
    let base = `Conejo de colores: ${this.colores.join(", ")}, orejas: ${this.orejas}`;
    return this.esAchuchable() ? base + ", quiero ser tu mejor amigooo" : base;
  };
}

// =======================
// Constructor de Gallina
// =======================
function Gallina(colorHuevos, edadMeses = 7) {
  this.colorHuevos = colorHuevos;
  this.huevosTotales = 0;
  this.huevosUltimaSemana = 0;
  this.edadMeses = edadMeses;
  this.huevosPorDia = [];

  this.ponerHuevo = function () {
    this.huevosTotales++;
    this.huevosUltimaSemana++;
    this.huevosPorDia.push(new Date());
    console.log("caaaaa caaaca ca caaaaaa");
  };

  this.indicePonibilidad = function () {
    const diasAdulta = Math.max(0, (this.edadMeses - 6) * 30);
    return diasAdulta > 0 ? this.huevosTotales / diasAdulta : 0;
  };

  this.controlar = function () {
    const ahora = new Date();
    const ultimaSemana = this.huevosPorDia.filter(h =>
      (ahora - h) / (1000 * 60 * 60 * 24) <= 7
    );
    if (this.indicePonibilidad() < 0.1 || ultimaSemana.length === 0) {
      console.warn("Aviso a Gallina Blanca");
    }
  };

  this.toString = function () {
    let msg = `Gallina pone huevos de color ${this.colorHuevos}, total: ${this.huevosTotales}, última semana: ${this.huevosUltimaSemana}`;
    if (this.indicePonibilidad() < 0.1) {
      msg += ". Poooo po po po, me voy al puchero";
    }
    return msg;
  };
}

// =======================
// Constructor de Vaca
// =======================
function Vaca(colores, longitudCuernos, tipoLeche) {
  this.colores = colores;
  this.cuernos = longitudCuernos;
  this.tipoLeche = tipoLeche;
  this.maxLeche = +(Math.random() * 20 + 10).toFixed(2); // 10–30 litros
  this.embarazada = false;
  this.lecheDada = 0;

  this.ordeñar = function () {
    if (this.embarazada) return 0;
    const litros = +(Math.random() * this.maxLeche).toFixed(2);
    this.lecheDada += litros;
    if (Math.random() < 0.3) this.mugir();
    return litros;
  };

  this.mugir = function () {
    console.log("muuuuuuu-cho cuidado que tengo cuernos");
  };

  this.toString = function () {
    let msg = `Vaca colores: ${this.colores.join(", ")}, leche: ${this.lecheDada.toFixed(2)}L`;
    if (this.embarazada) msg += ". Estoy esperando un ternerito";
    return msg;
  };
}

// =======================
// Constructor de Gallo
// =======================
function Gallo(raza) {
  const posiblesColores = ["azul", "verde", "amarillo", "marrón", "blanco", "negro", "gris"];
  this.raza = raza;
  this.colores = posiblesColores.filter(() => Math.random() < 0.4);
  this.ultimaHoraCanto = new Date(0);

  this.cantar = function () {
    const ahora = new Date();
    const horas = ahora.getHours();
    const diferencia = (ahora - this.ultimaHoraCanto) / 60000;

    if ((horas >= 4 && horas <= 8) || diferencia >= 5) {
      console.log("kikirikiiiiii");
      this.ultimaHoraCanto = ahora;
    } else {
      console.log("poo popopo pooo");
    }
  };

  this.toString = function () {
    return `Gallo raza: ${this.raza}, colores: ${this.colores.join(", ")}, último canto: ${this.ultimaHoraCanto.toLocaleTimeString()}`;
  };
}