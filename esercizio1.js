class User {
  constructor(_firstName, _lastName, _age, _location) {
    this.firstName = _firstName;
    this.lastname = _lastName;
    this.age = _age;
    this.location = _location;
  }
  compareAge(anotherUser) {
    if (this.age < anotherUser.age) {
      console.log("User1 è piu piccolo di User2");
    } else if (this.age > anotherUser.age) {
      console.log("User1 è piu grande di User2");
    } else {
      console.log("Gli Utenti hanno la stessa età");
    }
  }
}
const user1 = new User("Francesco", "Rossi", 52, "Milano");
const user2 = new User("Giovanni", "Bianchi", 64, "Roma");
user1.compareAge(user2);
