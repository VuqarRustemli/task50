let car = `{
  "brand": "BMW",
  "year": 2020,
  "color": "black"
}`;
let carObject = JSON.parse(car);

carObject.color = "red";

carObject.owner = "Həsən";

let updatedCarJSON = JSON.stringify(carObject);
console.log(updatedCarJSON);