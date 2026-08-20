const defaultRecipes = [
    {
        name: "Spaghetti Bolognese",
        ingredients: ["spaghetti", "ground beef", "tomato sauce", "onion", "garlic"],
        cookTime: "30 minutes"
    },
    {
        name: "Chicken Curry",
        ingredients: ["chicken", "curry powder", "coconut milk", "onion", "garlic"],
        cookTime: "45 minutes"
    },
    {
        name: "Vegetable Stir Fry",
        ingredients: ["broccoli", "carrots", "bell peppers", "soy sauce", "garlic"],
        cookTime: "20 minutes"
    }
];

// Check localStorage first. If nothing is saved yet, fall back to defaultRecipes.
const savedRecipes = localStorage.getItem("recipes");
const recipes = savedRecipes ? JSON.parse(savedRecipes) : defaultRecipes;

// Call this any time `recipes` changes, so the saved copy stays up to date.
function saveRecipes() {
    localStorage.setItem("recipes", JSON.stringify(recipes));
}

const recipeList = document.getElementById("recipe-list");

function displayRecipes() {
    recipeList.innerHTML = "";

    const searchValue = document.getElementById("search-bar").value;

    const filteredRecipes = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    filteredRecipes.forEach((recipe) => {
        const card = document.createElement("div");

        card.innerHTML = `
            <h2>${recipe.name}</h2>
            <p>Ingredients: ${recipe.ingredients.join(", ")}</p>
            <p>Cook Time: ${recipe.cookTime}</p>
            <button class="delete-button">Delete</button>
        `;

        const deleteButton = card.querySelector(".delete-button");

        deleteButton.addEventListener("click", function() {
            const recipeIndex = recipes.indexOf(recipe);
            recipes.splice(recipeIndex, 1);
            saveRecipes();
            displayRecipes();
        });

        recipeList.appendChild(card);
    });
}

const recipeForm = document.getElementById("recipe-form");

recipeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("recipe-name").value;
    const ingredients = document.getElementById("recipe-ingredients").value;
    const cookTime = document.getElementById("recipe-cooktime").value;

    recipes.push({
        name: name,
        ingredients: ingredients.split(",").map(item => item.trim()),
        cookTime: cookTime
    });

    saveRecipes();
    recipeForm.reset();
    displayRecipes();
});

const searchBar = document.getElementById("search-bar");

searchBar.addEventListener("input", function() {
    displayRecipes();
});

displayRecipes();