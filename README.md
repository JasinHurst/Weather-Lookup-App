Weather Lookup App
A simple little weather app I built to practice JavaScript.
You type a city name, and it shows the temperature, wind speed, and basic conditions using real API data.
What It Does
Takes user input (city name)
Calls the Open-Meteo Geocoding API → gets lat/lon
Calls the Weather API → gets current weather
Converts the weather code (0,1,2,3…) into readable text
Updates the page with the results
Handles bad input and missing cities

![App Screenshot](./Screenshot.png)
