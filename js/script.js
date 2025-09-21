const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = "";

for (let item of friends) {
    if (string !== "") {
        string +=  ",";
    }
    string += item;
}
console.log(string);


///

const cards = [
    'Card-1',
    'Card-2',
    'Card-3',
    'Card-4',
    'Card-5',
]
const cardToRemove = 2
cards.splice(cardToRemove, 1)
console.log(cards)

cards.splice(4, 0, 'Card-6')
console.log(cards)

cards.splice(2, 1, "Updated Card-4")
console.log(cards)