const recipes = [
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    image: "images/Lasagna-Bolognese.webp",
    rating: 4.9,
    reviews: 478,
    level: "Intermediate",
    cuisine: "Italian",
    prep: 30,
    cook: 90,
    servings: 4,
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
    instructions: [
      "Preheat the oven to 180°C. Heat a little olive oil in a large pan and cook the onion and carrots for 5 minutes until soft.",
      "Add the ground beef and cook until it is browned all over, breaking up any lumps.",
      "Stir in the canned tomatoes, season with salt and pepper, and simmer for 30 minutes until the sauce thickens.",
      "Spread a thin layer of meat sauce in a baking dish, then cover it with lasagna sheets.",
      "Add a layer of béchamel and mozzarella, then repeat the layers until you run out of ingredients.",
      "Finish with béchamel, mozzarella and parmesan, then bake for 40 minutes until golden and bubbling.",
      "Let it rest for 15 minutes, then garnish with fresh basil and serve."
    ],
    nutrition: { calories: 620, protein: 34, carbs: 52, fat: 29, fiber: 4, sodium: 890 },
    tips: [
      "Let the lasagna rest for 15 minutes before slicing so the layers hold together.",
      "Simmer the meat sauce low and slow, the longer it cooks the deeper the flavor.",
      "Add the fresh basil at the end to keep its aroma."
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "images/Thai-Green-Curry.jpg",
    rating: 4.7,
    reviews: 312,
    level: "Intermediate",
    cuisine: "Asian",
    prep: 15,
    cook: 25,
    servings: 4,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
      "Steamed jasmine rice, to serve"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in the Thai basil leaves and turn off the heat.",
      "Serve hot over steamed jasmine rice."
    ],
    nutrition: { calories: 450, protein: 32, carbs: 18, fat: 28, fiber: 5, sodium: 920 },
    tips: [
      "Do not boil the coconut milk too hard, a gentle simmer keeps the sauce smooth.",
      "Fry the curry paste in a little coconut cream first to release more flavor.",
      "Taste at the end and balance the sauce with more fish sauce or palm sugar."
    ]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    image: "images/Creamy-Spaghetti-Carbonara.jpg",
    rating: 4.8,
    reviews: 234,
    level: "Easy",
    cuisine: "Italian",
    prep: 15,
    cook: 20,
    servings: 4,
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta, diced",
      "4 large egg yolks",
      "2 whole eggs",
      "100g pecorino romano, grated",
      "50g parmesan cheese, grated",
      "2 garlic cloves",
      "Freshly ground black pepper",
      "Salt for the pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to a boil and cook the spaghetti until al dente.",
      "Fry the pancetta in a large pan over medium heat until golden and crispy.",
      "Whisk the eggs, egg yolks, pecorino and parmesan together in a bowl with plenty of black pepper.",
      "Drain the pasta, keeping a cup of the pasta water, and toss the pasta with the pancetta off the heat.",
      "Add the egg mixture and a splash of pasta water, then toss quickly until you get a creamy sauce.",
      "Serve immediately with extra cheese and black pepper."
    ],
    nutrition: { calories: 520, protein: 28, carbs: 62, fat: 18, fiber: 3, sodium: 680 },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Always mix the eggs with the pasta off the heat, or you will scramble them.",
      "Keep some pasta water, the starch makes the sauce silky."
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Tender grilled chicken in a creamy spiced tomato sauce",
    image: "images/Chicken-Tikka-Masala.avif",
    rating: 4.8,
    reviews: 389,
    level: "Intermediate",
    cuisine: "Indian",
    prep: 25,
    cook: 35,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "200g plain yogurt",
      "2 tablespoons tikka masala spice mix",
      "1 onion, finely chopped",
      "3 garlic cloves, minced",
      "1 tablespoon fresh ginger, grated",
      "400g canned tomatoes",
      "150ml heavy cream",
      "Fresh coriander leaves",
      "Basmati rice, to serve"
    ],
    instructions: [
      "Mix the chicken with the yogurt and half of the spice mix, then marinate for at least 30 minutes.",
      "Grill or pan-fry the chicken pieces until they are charred and cooked through.",
      "In a large pan, cook the onion until soft, then add the garlic and ginger for 1 minute.",
      "Add the remaining spices and the canned tomatoes and simmer for 15 minutes.",
      "Stir in the cream and the chicken and simmer for 10 more minutes.",
      "Garnish with fresh coriander and serve with basmati rice."
    ],
    nutrition: { calories: 480, protein: 38, carbs: 22, fat: 26, fiber: 4, sodium: 760 },
    tips: [
      "Marinate the chicken overnight for the most tender and flavorful result.",
      "Char the chicken well, that smoky taste is what makes a great tikka masala.",
      "Add the cream off the heat to keep the sauce from splitting."
    ]
  },
  {
    name: "Beef Tacos",
    description: "Crispy corn tortillas filled with seasoned beef and fresh toppings",
    image: "images/Beef-Tacos.jpg",
    rating: 4.6,
    reviews: 276,
    level: "Easy",
    cuisine: "Mexican",
    prep: 15,
    cook: 15,
    servings: 4,
    ingredients: [
      "8 small corn tortillas",
      "500g ground beef",
      "2 tablespoons taco seasoning",
      "1 onion, diced",
      "2 tomatoes, diced",
      "1 cup shredded lettuce",
      "150g cheddar cheese, grated",
      "1 avocado, sliced",
      "Sour cream",
      "Lime wedges"
    ],
    instructions: [
      "Heat a pan over medium heat and cook the onion for 3 minutes until soft.",
      "Add the ground beef and cook until browned, about 7 minutes.",
      "Stir in the taco seasoning with a splash of water and cook for 2 more minutes.",
      "Warm the tortillas in a dry pan for 30 seconds on each side.",
      "Fill each tortilla with beef, lettuce, tomatoes, cheese and avocado.",
      "Top with sour cream and serve with lime wedges."
    ],
    nutrition: { calories: 410, protein: 26, carbs: 32, fat: 20, fiber: 6, sodium: 640 },
    tips: [
      "Warm the tortillas just before serving so they stay soft and do not crack.",
      "Drain extra fat from the beef so the tacos are not soggy.",
      "A squeeze of fresh lime at the end brightens all the flavors."
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic Neapolitan pizza with tomato, fresh mozzarella and basil",
    image: "images/Margherita-Pizza.avif",
    rating: 4.7,
    reviews: 451,
    level: "Easy",
    cuisine: "Italian",
    prep: 20,
    cook: 15,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "100g tomato sauce",
      "150g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "1 pinch of salt",
      "Semolina or flour for dusting"
    ],
    instructions: [
      "Preheat the oven to its highest temperature, with a baking tray inside to heat up.",
      "Stretch the dough into a round shape on a floured surface.",
      "Spread the tomato sauce over the dough, leaving a border for the crust.",
      "Add the mozzarella slices and drizzle with olive oil.",
      "Bake for 10-12 minutes until the crust is golden and the cheese is bubbling.",
      "Top with fresh basil leaves and serve right away."
    ],
    nutrition: { calories: 540, protein: 22, carbs: 68, fat: 20, fiber: 4, sodium: 810 },
    tips: [
      "Pat the mozzarella dry with a paper towel so the pizza does not get watery.",
      "A very hot oven is the secret to a crispy crust.",
      "Add the basil after baking so it stays fresh and green."
    ]
  },
  {
    name: "Teriyaki Salmon Bowl",
    description: "Glazed salmon over steamed rice with crisp vegetables",
    image: "images/Teriyaki-Salmon-Bowl.jpg",
    rating: 4.8,
    reviews: 198,
    level: "Easy",
    cuisine: "Japanese",
    prep: 10,
    cook: 15,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "4 tablespoons teriyaki sauce",
      "1 cup sushi rice",
      "1 cucumber, sliced",
      "1 carrot, shredded",
      "1 avocado, sliced",
      "2 spring onions, chopped",
      "1 tablespoon sesame seeds"
    ],
    instructions: [
      "Cook the sushi rice according to the package instructions.",
      "Marinate the salmon in half of the teriyaki sauce for 10 minutes.",
      "Pan-fry the salmon skin-side down for 4 minutes, flip, and cook for 3 more minutes.",
      "Pour the rest of the teriyaki sauce into the pan and let it thicken for 1 minute.",
      "Divide the rice between two bowls and add the cucumber, carrot and avocado.",
      "Place the salmon on top and sprinkle with sesame seeds and spring onions."
    ],
    nutrition: { calories: 560, protein: 36, carbs: 58, fat: 21, fiber: 5, sodium: 900 },
    tips: [
      "Pat the salmon dry before cooking to get a crispy golden skin.",
      "Do not overcook the salmon, it should stay juicy in the middle.",
      "Rinse the rice until the water runs clear for a fluffier texture."
    ]
  },
  {
    name: "Greek Chicken Souvlaki",
    description: "Lemon and oregano marinated chicken skewers with tzatziki",
    image: "images/Greek-Chicken-Souvlaki.jpg",
    rating: 4.5,
    reviews: 167,
    level: "Easy",
    cuisine: "Greek",
    prep: 20,
    cook: 15,
    servings: 4,
    ingredients: [
      "600g chicken thigh, cubed",
      "3 tablespoons olive oil",
      "2 lemons, juiced",
      "3 garlic cloves, minced",
      "1 tablespoon dried oregano",
      "4 pita breads",
      "200g tzatziki",
      "1 tomato, sliced",
      "1 red onion, sliced"
    ],
    instructions: [
      "Mix the olive oil, lemon juice, garlic and oregano in a bowl.",
      "Add the chicken and marinate for at least 1 hour in the fridge.",
      "Thread the chicken onto skewers.",
      "Grill the skewers for 12-15 minutes, turning often, until cooked through.",
      "Warm the pita breads on the grill for 1 minute.",
      "Serve the chicken in the pita with tzatziki, tomato and red onion."
    ],
    nutrition: { calories: 470, protein: 35, carbs: 38, fat: 18, fiber: 3, sodium: 720 },
    tips: [
      "Soak wooden skewers in water for 30 minutes so they do not burn.",
      "Chicken thighs stay juicier than breast on the grill.",
      "Marinate for longer if you can, the lemon makes the meat tender."
    ]
  }
];

const recipeImage = document.getElementById("recipeImage");
const recipeRating = document.getElementById("recipeRating");
const recipeReviews = document.getElementById("recipeReviews");
const recipePrep = document.getElementById("recipePrep");
const recipeCook = document.getElementById("recipeCook");
const recipeServings = document.getElementById("recipeServings");
const recipeLevel = document.getElementById("recipeLevel");
const recipeCuisine = document.getElementById("recipeCuisine");
const recipeTitle = document.getElementById("recipeTitle");
const recipeDescription = document.getElementById("recipeDescription");
const timeAlert = document.getElementById("timeAlert");
const ingredientsList = document.getElementById("ingredientsList");
const instructionsList = document.getElementById("instructionsList");
const nutritionGrid = document.getElementById("nutritionGrid");
const tipsList = document.getElementById("tipsList");
const tryBtn = document.getElementById("tryBtn");
const ingredientsTab = document.getElementById("ingredients-tab");

let currentIndex = -1;


function getRandomIndex() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * recipes.length);
  } while (randomIndex === currentIndex);
  return randomIndex;
}

function renderIngredients(ingredients) {
  let html = "";
  for (let i = 0; i < ingredients.length; i++) {
    html += '<li><span class="ingredient-number">' + (i + 1) + "</span>" + ingredients[i] + "</li>";
  }
  ingredientsList.innerHTML = html;
}

function renderInstructions(instructions) {
  let html = "";
  for (let i = 0; i < instructions.length; i++) {
    html += '<li><span class="step-number">' + (i + 1) + '</span><span class="step-text">' + instructions[i] + "</span></li>";
  }
  instructionsList.innerHTML = html;
}

function renderNutrition(nutrition) {
  nutritionGrid.innerHTML =
    nutritionCard(nutrition.calories, " kcal", "Calories") +
    nutritionCard(nutrition.protein, "g", "Protein") +
    nutritionCard(nutrition.carbs, "g", "Carbohydrates") +
    nutritionCard(nutrition.fat, "g", "Fat") +
    nutritionCard(nutrition.fiber, "g", "Fiber") +
    nutritionCard(nutrition.sodium, "mg", "Sodium");
}

function nutritionCard(value, unit, label) {
  return (
    '<div class="nutrition-card">' +
    '<div class="nutrition-value">' + value + '<span class="nutrition-unit">' + unit + "</span></div>" +
    '<div class="nutrition-label">' + label + "</div>" +
    "</div>"
  );
}

function renderTips(tips) {
  let html = "";
  for (let i = 0; i < tips.length; i++) {
    html +=
      '<div class="tip">' +
      '<span class="tip-icon"><i class="fa-solid fa-lightbulb"></i></span>' +
      '<p class="tip-text">' + tips[i] + "</p>" +
      "</div>";
  }
  tipsList.innerHTML = html;
}

function showRecipe(index) {
  const recipe = recipes[index];
  currentIndex = index;

  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.name;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = "(" + recipe.reviews + " reviews)";
  recipePrep.textContent = recipe.prep + " min";
  recipeCook.textContent = recipe.cook + " min";
  recipeServings.textContent = recipe.servings + " people";

  recipeLevel.textContent = recipe.level;
  recipeCuisine.textContent = recipe.cuisine;
  recipeTitle.textContent = recipe.name;
  recipeDescription.textContent = recipe.description;

  if (recipe.prep + recipe.cook > 45) {
    timeAlert.classList.remove("d-none");
  } else {
    timeAlert.classList.add("d-none");
  }

  renderIngredients(recipe.ingredients);
  renderInstructions(recipe.instructions);
  renderNutrition(recipe.nutrition);
  renderTips(recipe.tips);

  ingredientsTab.click();
  ingredientsList.scrollTop = 0;
  instructionsList.scrollTop = 0;
}

function showRandomRecipe() {
  showRecipe(getRandomIndex());
}

tryBtn.addEventListener("click", showRandomRecipe);

showRandomRecipe();
