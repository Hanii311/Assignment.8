// =====================
// The Magic Potion Shop
// =====================

// 1. Start the Game
let playerName = prompt("Welcome, apprentice! What is your name?");
let playerAge = parseInt(prompt("How old are you?"), 10);
let favoriteElement = prompt("What is your favorite element? (fire, water, earth, air)");

alert(`Welcome ${playerName}! At ${playerAge}, you're just the right age to master the powers of ${favoriteElement}!`);

let gold = 0;

// 2. Stock Setup
let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

let potionStock = {
  'Healing Potion': { quantity: 5, price: 10 },
  'Mana Elixir': { quantity: 3, price: 15 },
  'Invisibility Draft': { quantity: 2, price: 25 },
  'Fire Resistance': { quantity: 4, price: 20 }
};

// Helper function: Display potion menu
function getPotionMenu() {
  return potions.map((p, index) => `${index + 1}. ${p} — ${potionStock[p].price} gold (Stock: ${potionStock[p].quantity})`).join("\n");
}

// 3. Customer Orders
for (let i = 0; i < 3; i++) {
  let customer = prompt("A customer is here! Take their order? (yes/no)").toLowerCase();

  if (customer === "yes") {
    alert("Potion Menu:\n" + getPotionMenu());
    let order = prompt("Which potion would they like? (Enter name)").toLowerCase();

    let foundPotion = potions.find(p => p.toLowerCase() === order);

    if (foundPotion) {
      if (potionStock[foundPotion].quantity > 0) {
        potionStock[foundPotion].quantity--;
        gold += potionStock[foundPotion].price;
        alert(`You sold 1 ${foundPotion}! You now have ${gold} gold.`);
      } else {
        alert(`Sorry, ${foundPotion} is out of stock.`);
      }
    } else {
      alert("We don't have that potion.");
    }
  } else {
    alert("You ignored the customer. They leave the shop.");
  }
}

// 4. Brewing Potions
function brewPotion(potionName, amount) {
  if (potionStock[potionName] !== undefined) {
    potionStock[potionName].quantity += amount;
    alert(`Brewed ${amount} ${potionName}(s)! Stock is now ${potionStock[potionName].quantity}.`);
  } else {
    alert("That potion does not exist in our records.");
  }
}

let brewTimes = 0;
while (brewTimes < 3) {
  let brewChoice = prompt("Would you like to brew a potion? (yes/no)").toLowerCase();
  if (brewChoice === "yes") {
    alert("Potion Menu:\n" + potions.join("\n"));
    let potionToBrew = prompt("Which potion would you like to brew?").toLowerCase();
    let foundPotion = potions.find(p => p.toLowerCase() === potionToBrew);

    if (foundPotion) {
      let amount = parseInt(prompt("How many would you like to brew?"), 10);
      brewPotion(foundPotion, amount);
    } else {
      alert("Invalid potion name.");
    }
  } else {
    break;
  }
  brewTimes++;
}

// 5. End of Day Report
let totalPotionsLeft = 0;
let potionReport = "";
for (let potion in potionStock) {
  totalPotionsLeft += potionStock[potion].quantity;
  potionReport += `${potion}: ${potionStock[potion].quantity} left\n`;
}

alert(
  `End of Day Report:\n` +
  `-----------------\n` +
  potionReport +
  `Total gold earned: ${gold}\n` +
  `Great job, ${playerName}! You brewed potions and served your customers well today!`
);
