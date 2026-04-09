class Person {
    constructor({name, age, favoriteColor}) {
        this.firstName = name.split(" ")[0]
        this.lastName = name.split(" ")[1]
        this.age = age
        this.favoriteColor = favoriteColor
    }

    hadBirthday() {
        this.age++
    }
}

const person1 = new Person({name: "Rainer Zufall", age: Math.floor(Math.random() * 80 + 10), favoriteColor: "blue"})
const person2 = new Person({name: "Max Musterman", age: Math.floor(Math.random() * 80 + 10), favoriteColor: "blue"})

const people = [person1, person2];

let combinedAge = 0;

for (const person of people) {
    combinedAge += person.age

    console.log(person.firstName, person.lastName, person.age)

    person.hadBirthday()

    console.log(person.age)
}

console.log(combinedAge)