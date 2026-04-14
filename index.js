// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// Your code here!
allStates = [
  ["AL"], ["AK"], ["AS"], ["AR"], ["AZ"], ["CA"], ["CO"], ["CT"],
  ["DE"], ["DC"], ["FL"], ["GA"], ["GU"], ["HI"], ["ID"], ["IL"],
  ["IN"], ["IA"], ["KS"], ["KY"], ["LA"], ["ME"], ["MD"], ["MA"],
  ["MI"], ["MN"], ["MS"], ["MO"], ["MT"], ["NE"], ["NV"], ["NH"],
  ["NJ"], ["NM"], ["NY"], ["NC"], ["ND"], ["OH"], ["OK"], ["OR"],
  ["PA"], ["PR"], ["RI"], ["SC"], ["SD"], ["TN"], ["TX"], ["UT"],
  ["VT"], ["VI"], ["VA"], ["WA"], ["WV"], ["WI"], ["WY"], ["MP"],
  ["PW"], ["FM"], ["MH"]
]
alertDisplay = document.getElementById('alerts-display')

function fetchWeatherAlerts(state){
    return fetch(weatherApi + state)
        .then(response => {
            return response.json().then(data => {
                if (!response.ok){
                    // ✅ Use API error message if available
                    throw new Error(data.title || `Status ${response.status}`);
                }
                return data;
            });
        });
}
function displayAlerts(data){
    alertDisplay.innerHTML = "";

    data.features.forEach(alt =>{
        const li = document.createElement('li');
        li.textContent = alt.properties.headline;
        alertDisplay.appendChild(li);
    });
}



weatherBtn = document.getElementById('fetch-alerts')
stateInput = document.getElementById("state-input")
errormsg =document.getElementById("error-message")

weatherBtn.addEventListener('click', () => {
    const stateInputValue = stateInput.value.toUpperCase();

    // Clear UI first
    alertDisplay.innerHTML = "";

    if (!stateInputValue){
        errormsg.textContent = "Please enter a state code";
        errormsg.style.display = "block";
        stateInput.value = "";
        return;
    }

    const found = allStates.some(state => state[0] === stateInputValue);

    if (!found){
        errormsg.textContent = "Invalid state code";
        errormsg.style.display = "block";
        stateInput.value = "";
        return;
    }

    fetchWeatherAlerts(stateInputValue)
        .then(data => {
            // ✅ clear error on success
            errormsg.textContent = "";
            errormsg.style.display = "none";

            displayAlerts(data);
        })
        .catch(errorObject => {
            // ✅ REQUIRED for test
            errormsg.textContent = errorObject.message;
            errormsg.style.display = "block";
        });

    // ✅ clear input AFTER click
    stateInput.value = "";
});

