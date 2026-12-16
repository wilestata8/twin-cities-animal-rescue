
// Twin Cities Animal Rescue
// Touchstone 4: Interactivity and Client-Side Data

// Animal categories array
const animals = ["Dogs", "Cats", "Small Animals"];

// Favorites array
let favorites = [];

// Load saved favorites from browser storage
function loadFavorites() {
    const savedFavorites = localStorage.getItem("animalFavorites");

    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }
}

// Save favorites to browser storage
function saveFavorites() {
    localStorage.setItem(
        "animalFavorites",
        JSON.stringify(favorites)
    );
}

// Add or remove an animal from favorites
function toggleFavorite(animal) {
    if (!animals.includes(animal)) {
        return;
    }

    if (favorites.includes(animal)) {
        favorites = favorites.filter(item => item !== animal);
    } else {
        favorites.push(animal);
    }

    saveFavorites();
    updateFavorites();
}

// Update the favorites list and counter
function updateFavorites() {
    const favoritesList = document.getElementById("favorites-list");
    const favoritesCount = document.getElementById("favorites-count");

    favoritesCount.textContent = favorites.length;
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        const listItem = document.createElement("li");
        listItem.textContent = "No favorites selected yet.";
        favoritesList.appendChild(listItem);
    } else {
        favorites.forEach(function(animal) {
            const listItem = document.createElement("li");
            listItem.textContent = animal;
            favoritesList.appendChild(listItem);
        });
    }

    // Update favorite buttons
    const buttons = document.querySelectorAll(".favorite-button");

    buttons.forEach(function(button) {
        const animal = button.dataset.animal;

        if (favorites.includes(animal)) {
            button.textContent = "♥ Saved " + animal;
            button.classList.add("saved");
            button.setAttribute("aria-pressed", "true");
        } else {
            button.textContent = "♡ Save " + animal;
            button.classList.remove("saved");
            button.setAttribute("aria-pressed", "false");
        }
    });
}

// Clear all saved favorites
function clearFavorites() {
    favorites = [];
    saveFavorites();
    updateFavorites();
}

// Initialize the Gallery feature
function initializeFavorites() {
    if (!document.getElementById("favorites-list")) {
        return;
    }

    loadFavorites();
    updateFavorites();

    const buttons = document.querySelectorAll(".favorite-button");

    buttons.forEach(function(button) {
        button.addEventListener("click", function() {
            toggleFavorite(button.dataset.animal);
        });
    });

    document.getElementById("clear-favorites")
        .addEventListener("click", clearFavorites);
}

// Run JavaScript when the page is ready
document.addEventListener("DOMContentLoaded", initializeFavorites);
