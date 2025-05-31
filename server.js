
//1. Be Polite, Greet the User--------------------------------------------------

const express = require('express');
const app =express();
const port = 3000;
//Route: /greeting/:username
app.get('/greeting/:username', (req, res) => {
    const username = req.params.username;
    res.send(`Hello there, ${username}!`);
});

app.listen(3000, () => {
    console.log(`Listening on port 3000`);
});




//2. Rolling the Dice----------------------------------------------------------

//Route: /roll/:number
app.get('/roll/:number', (req, res) => {
    const numberParam = req.params.number;
    const max = parseInt(numberParam, 10);

    //check if it's a valid number
    if(isNaN(max)) {
    res.send("you must specify a number.");
    } else {
        const roll = Math.floor(Math.random() * (max = 1));
        res.send(`you rolled a ${roll}.`);
    }
});

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});




//3. I Want THAT One!------------------------------------------------------------

// Collectibles array
const collectibles = [
  { name: 'shiny ball', price: 5.95 },
  { name: 'autographed picture of a dog', price: 10 },
  { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];

// Route: /collectibles/:index
app.get('/collectibles/:index', (req, res) => {
  const index = parseInt(req.params.index, 10);
  // Check if index is within bounds of the array
  if (index >= 0 && index < collectibles.length) {
    const item = collectibles[index];
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`);
  } else {
    res.send("This item is not yet in stock. Check back soon!");
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});




//4. Filter Shoes by Query Parameters--------------------------------------------

// Shoes data
const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];

// Route: /shoes
app.get('/shoes', (req, res) => {
  let filteredShoes = shoes;
  const minPrice = parseFloat(req.query['min-price']);
  const maxPrice = parseFloat(req.query['max-price']);
  const type = req.query.type;
  // Filter by min-price if provided
  if (!isNaN(minPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
  }
  // Filter by max-price if provided
  if (!isNaN(maxPrice)) {
    filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
  }
  // Filter by type if provided
  if (type) {
    filteredShoes = filteredShoes.filter(shoe => shoe.type === type.toLowerCase());
  }
  res.send(filteredShoes);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
