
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

// Touchstone 4: Volunteer Form Validation

function initializeVolunteerForm() {
    const form = document.getElementById("volunteer-form");

    // Only run this feature on the Get Involved page
    if (!form) {
        return;
    }

    const name = document.getElementById("volunteer-name");
    const email = document.getElementById("volunteer-email");
    const interest = document.getElementById("volunteer-interest");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const successMessage = document.getElementById("volunteer-success");

    // Restore the saved volunteer preference
    const savedInterest = localStorage.getItem("volunteerInterest");

    if (savedInterest) {
        interest.value = savedInterest;
    }

    // Validate the form when the user submits it
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        // Reset previous feedback
        nameError.textContent = "";
        emailError.textContent = "";
        successMessage.textContent = "";

        name.classList.remove("invalid-field");
        email.classList.remove("invalid-field");

        name.setAttribute("aria-invalid", "false");
        email.setAttribute("aria-invalid", "false");

        let isValid = true;

        // Validation check 1: Full name
        if (name.value.trim().length < 2) {
            nameError.textContent =
                "Please enter at least 2 characters for your name.";

            name.classList.add("invalid-field");
            name.setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Validation check 2: Email address
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent =
                "Please enter a valid email address.";

            email.classList.add("invalid-field");
            email.setAttribute("aria-invalid", "true");

            isValid = false;
        }

        // Stop processing if validation fails
        if (!isValid) {
            if (name.getAttribute("aria-invalid") === "true") {
                name.focus();
            } else {
                email.focus();
            }

            return;
        }

        // Save the volunteer preference
        localStorage.setItem(
            "volunteerInterest",
            interest.value
        );

        // Display confirmation
        successMessage.textContent =
            "Your volunteer preference has been saved: "
            + interest.value + ".";
    });
}

// Initialize the volunteer form when the page loads
document.addEventListener(
    "DOMContentLoaded",
    initializeVolunteerForm
);


// Run JavaScript when the page is ready
document.addEventListener("DOMContentLoaded", initializeFavorites);
