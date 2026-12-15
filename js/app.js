document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("calorie-form");

    const activityFactors = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        "very-active": 1.9
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const weight = parseFloat(document.getElementById("weight").value);
        const height = parseFloat(document.getElementById("height").value);
        const age = parseFloat(document.getElementById("age").value);
        const gender = document.getElementById("gender").value;
        const activity = document.getElementById("activity").value;

        if (
            Number.isNaN(weight) || weight <= 0 ||
            Number.isNaN(height) || height <= 0 ||
            Number.isNaN(age) || age <= 0 ||
            !gender || !activityFactors[activity]
        ) {
            return;
        }

        // Fórmula de Harris-Benedict (revisada)
        const bmr = gender === "male"
            ? 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
            : 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);

        const maintenance = Math.round(bmr * activityFactors[activity]);
        const deficit = Math.max(1200, Math.round(maintenance - 500));
        const surplus = Math.round(maintenance + 350);

        // Distribución base de macros sobre mantenimiento (ajustable)
        const proteinGrams = Math.round(weight * 2);
        const fatGrams = Math.round(weight * 0.9);
        const proteinCalories = proteinGrams * 4;
        const fatCalories = fatGrams * 9;
        const carbsGrams = Math.max(0, Math.round((maintenance - proteinCalories - fatCalories) / 4));

        document.getElementById("maintenance-calories").textContent = `${maintenance} kcal`;
        document.getElementById("deficit-calories").textContent = `${deficit} kcal`;
        document.getElementById("surplus-calories").textContent = `${surplus} kcal`;

        document.getElementById("protein-grams").textContent = `${proteinGrams} g`;
        document.getElementById("carbs-grams").textContent = `${carbsGrams} g`;
        document.getElementById("fat-grams").textContent = `${fatGrams} g`;
    });
});