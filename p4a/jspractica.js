fetch('./heros.json')
  .then(response => response.json())
  .then(jsondata => procesarJSON(jsondata))
  .catch(e => console.log(e));

function procesarJSON(jsondata) {

  const heroes = jsondata.data.results;
  const main = document.querySelector("main");
  const contenedor = document.createElement("div");
  contenedor.classList.add("container", "mt-4");
  const fila = document.createElement("div");
  fila.classList.add("row", "g-4");

  heroes.forEach(hero => {
    const col = document.createElement("div");
    col.classList.add("col-12", "col-md-4", "col-lg-3");

    const card = document.createElement("div");
    card.classList.add("card", "h-100", "shadow-sm");

    const img = document.createElement("img");
    img.src = `${hero.thumbnail.path}.${hero.thumbnail.extension}`;
    img.classList.add("card-img-top");
    img.alt = hero.name;

    const body = document.createElement("div");
    body.classList.add("card-body");

    const nombre = document.createElement("h5");
    nombre.classList.add("card-title");
    nombre.textContent = hero.name;

    const descripcion = document.createElement("p");
    descripcion.classList.add("card-text");
    descripcion.textContent = hero.description || "Sin descripción disponible.";

    body.appendChild(nombre);
    body.appendChild(descripcion);
    card.appendChild(img);
    card.appendChild(body);
    col.appendChild(card);
    fila.appendChild(col);
  });

  contenedor.appendChild(fila);
  main.appendChild(contenedor);

  // --- no tocar ---
  const a = document.createElement("a");
  const archivo = new Blob([`
  <!doctype html>
  <html lang="en">
  `+ document.head.outerHTML + `
  `+ document.body.outerHTML + `
  </html>`], { type: 'html' });
  const url = URL.createObjectURL(archivo);
  a.href = url;
  a.download = "statico.html";
  a.innerHTML = "descarga el html que has creado con js y el dom";
  document.getElementsByTagName("footer")[0].appendChild(a);
}
