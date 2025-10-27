const petForm = document.getElementById('petForm');
const petList = document.getElementById('petList');
const pets = [];
let editingPetCode = null; // Para identificar si estamos editando

// --- VALIDACIONES ---
function validatePet(pet) {
  const urlPattern = /\.(jpeg|jpg|png|gif)$/i;
  const codePattern = /^[A-Za-z]{3}\d{3}$/;
  const today = new Date();

  if (!pet.name || !pet.description || !pet.imageUrl || !pet.birthDate || !pet.price || !pet.code) {
    alert('Todos los campos son obligatorios.');
    return false;
  }

  if (!urlPattern.test(pet.imageUrl)) {
    alert('La URL de la imagen no es válida.');
    return false;
  }

  const birth = new Date(pet.birthDate);
  if (birth > today) {
    alert('La fecha de nacimiento no puede ser futura.');
    return false;
  }

  if (pet.price <= 0) {
    alert('El precio debe ser mayor a 0.');
    return false;
  }

  if (!codePattern.test(pet.code)) {
    alert('El código debe tener tres letras seguidas de tres números (ej: DOG123).');
    return false;
  }

  return true;
}

// --- RENDERIZADO DE MASCOTAS ---
function renderPets() {
  petList.innerHTML = '';

  pets.forEach(pet => {
    const card = document.createElement('div');
    card.className = 'pet-card';
    card.innerHTML = `
      <img src="${pet.imageUrl}" alt="${pet.name}">
      <h3>${pet.name}</h3>
      <p>${pet.description}</p>
      <p><strong>Nacimiento:</strong> ${pet.birthDate}</p>
      <p><strong>Precio:</strong> $${pet.price}</p>
      <p><strong>Código:</strong> ${pet.code}</p>
      <div class="card-buttons">
        <button class="edit-btn">Editar</button>
        <button class="delete-btn">Eliminar</button>
      </div>
    `;

    // Botón eliminar
    card.querySelector('.delete-btn').addEventListener('click', () => {
      const index = pets.findIndex(p => p.code === pet.code);
      pets.splice(index, 1);
      renderPets();
    });

    // Botón editar
    card.querySelector('.edit-btn').addEventListener('click', () => {
      document.getElementById('name').value = pet.name;
      document.getElementById('description').value = pet.description;
      document.getElementById('imageUrl').value = pet.imageUrl;
      document.getElementById('birthDate').value = pet.birthDate;
      document.getElementById('price').value = pet.price;
      document.getElementById('code').value = pet.code;

      editingPetCode = pet.code;
      document.getElementById('addBtn').textContent = 'Actualizar Mascota';
    });

    petList.appendChild(card);
  });
}

// --- EVENTO SUBMIT ---
petForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const pet = {
    name: document.getElementById('name').value.trim(),
    description: document.getElementById('description').value.trim(),
    imageUrl: document.getElementById('imageUrl').value.trim(),
    birthDate: document.getElementById('birthDate').value,
    price: parseFloat(document.getElementById('price').value),
    code: document.getElementById('code').value.trim().toUpperCase()
  };

  if (!validatePet(pet)) return;

  if (editingPetCode) {
    const index = pets.findIndex(p => p.code === editingPetCode);
    pets[index] = pet;
    editingPetCode = null;
    document.getElementById('addBtn').textContent = 'Agregar Mascota';
  } else {
    // Evita códigos duplicados
    if (pets.some(p => p.code === pet.code)) {
      alert('Ya existe una mascota con ese código.');
      return;
    }
    pets.push(pet);
  }

  petForm.reset();
  renderPets();
});
