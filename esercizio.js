const newAnimals = [];
class Pet {
  constructor(_petName, _ownerName, _species, _breed) {
    this.petName = _petName;
    this.ownerName = _ownerName;
    this.species = _species;
    this.breed = _breed;
  }
  compareOwnerName(anotheranimal) {
    if (this.ownerName === anotheranimal.ownerName) {
      return true;
    } else {
      return false;
    }
  }
}

const formPet = document.getElementById("pet");
formPet.addEventListener("submit", function (e) {
  e.prevenDefault();
  const petNameInput = document.getElementById("petName");
  const ownerNameInput = document.getElementById("ownerName");
  const speciesInput = document.getElementById("species");
  const breedInput = document.getElementById("breed");
  const animal1 = new Pet(petNameInput.value, ownerNameInput.value, speciesInput.value, breedInput.value);
  console.log("animal", animal1);
  newAnimals.push(animal1);
  console.log(newAnimals);
  if (newAnimals.length > 1) {
    alert(newAnimals[newAnimals.length - 1].compareOwnerName(newAnimals[newAnimals.length - 2]));
  }
});
