
// Search Meals
function connect() {

    var searchTerm = document.getElementById("searchBox").value;
    var resultCount = document.getElementById("resultCount").value;

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (searchTerm == "") {
        alert("Please enter a meal name!");
        return;
    }

    if (resultCount == "" || resultCount < 1 || resultCount % 1 != 0) {
        alert("Please enter a valid integer number!");
        return;
    }

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => display(data, resultCount));

}


// Display Selected Meals
function display(data, resultCount) {

    allMeals = data.meals;

    var oldContent = document.getElementById("displayArea");
    oldContent.textContent = "";

    if (data.meals == null) {
        oldContent.textContent = "No meals found!";
        return;
    }

    for (var i = 0; i < resultCount && i < data.meals.length; i++) {

        var newDiv = document.createElement("div");

        newDiv.classList.add("col-md-6", "col-lg-4");

        newDiv.innerHTML = 
            `<div class="innerStyle">

                <h3>${data.meals[i].strMeal}</h3>
                <p>Meal ID: ${data.meals[i].idMeal}</p>
                <p>Meal Name: ${data.meals[i].strMeal}</p>
                <p>Meal Title: <b>${data.meals[i].strMeal}</b></p>
                <img src="${data.meals[i].strMealThumb}"><br>
                <b>Cooking Instructions:</b>
                <p>${data.meals[i].strInstructions}</p>

            </div>`;


        oldContent.appendChild(newDiv);

    }
}