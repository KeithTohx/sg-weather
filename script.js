// get and display current Date 
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let currentDate = new Date()
let formatDay = days[currentDate.getDay()];
let formatDate = currentDate.getDate() + " " + months[currentDate.getMonth()] + " " + currentDate.getFullYear();
$("#currentDate").html(`Welcome! Today is ${formatDay}, ${formatDate}.`);


/* --- BUTTON ACTIONS --- */
const aq_btn = document.getElementById("aq_btn")
aq_btn.addEventListener("click", function(){
    if (aq_btn.textContent == "More details >") {
        $("#air_quality").show()
        $("#weather_forecast").hide()
        $("#aq_btn").html("Close >")
        $("#wf_btn").html("More details >")
    }
    else if (aq_btn.textContent == "Close >") {
        $("#air_quality").hide()
        $("#weather_forecast").hide()
        $("#aq_btn").html("More details >")
    }
    
    $("#psi_24hr").css('background', '#ffffff')
    $("#pm25_1hr").css('background', '#ffffff')
    $("#24hr_weather").css('background', '#ffffff')
    $("#4day_outlook").css('background', '#ffffff')
    $("#period1").css('background', '#ffffff')
    $("#period2").css('background', '#ffffff')
    $("#period3").css('background', '#ffffff')
    
    $("#pm25").hide();
    $("#psi").hide();
    $("#periodregion").hide();
    $("#weather").hide();
    $("#outlook").hide();
    
});

const wf_btn = document.getElementById("wf_btn")
wf_btn.addEventListener("click", function(){

    if (wf_btn.textContent == "More details >") {
        $("#air_quality").hide()
        $("#weather_forecast").show()
        $("#aq_btn").html("More details >")
        $("#wf_btn").html("Close >")
    }
    else if (wf_btn.textContent == "Close >") {
        $("#air_quality").hide()
        $("#weather_forecast").hide()
        $("#wf_btn").html("More details >")
    }

    $("#psi_24hr").css('background', '#ffffff')
    $("#pm25_1hr").css('background', '#ffffff')
    $("#24hr_weather").css('background', '#ffffff')
    $("#4day_outlook").css('background', '#ffffff')
    $("#period1").css('background', '#ffffff')
    $("#period2").css('background', '#ffffff')
    $("#period3").css('background', '#ffffff')

    $("#pm25").hide();
    $("#psi").hide();
    $("#periodregion").hide();
    $("#weather").hide();
    $("#outlook").hide();
});



/* --- Pollutant Standards Index (PSI) --- */

var settings_psi = {
    "url": "https://api-open.data.gov.sg/v2/real-time/api/psi",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_psi).done(function (response) {

    var psi_time = (response.data.items[0].updatedTimestamp).split("T")
    $("#title_time").append("Air Quality as at " + (psi_time[1]).split(":")[0] + (psi_time[1]).split(":")[1] + "hrs");

    var psi_west = response.data.items[0].readings.psi_twenty_four_hourly.west
    var psi_east = response.data.items[0].readings.psi_twenty_four_hourly.east
    var psi_central = response.data.items[0].readings.psi_twenty_four_hourly.central
    var psi_south = response.data.items[0].readings.psi_twenty_four_hourly.south
    var psi_north = response.data.items[0].readings.psi_twenty_four_hourly.north
    
    var psi_values = [psi_west, psi_east, psi_central, psi_south, psi_north]
    var max = Math.max(...psi_values)
    var min = Math.min(...psi_values)
    var psi_range = min + " - " + max
    $("#psi_range").append(psi_range)

    var psi_desc = getPSIDescriptor(max)
    $("#psi_desc").append("(" + psi_desc + ")")


    const psi_24hr = document.getElementById("psi_24hr")
    psi_24hr.addEventListener("click", function(){
        $("#psi").show()
        $("#pm25").hide()
        $("#psi_24hr").css('background', '#ffffff')
        $("#pm25_1hr").css('background', '#aaaaaa')

        $("#psi_time").html("");
        $("#psi_west").html("");
        $("#psi_east").html("");
        $("#psi_central").html("");
        $("#psi_south").html("");
        $("#psi_north").html("");

        $("#psi_time").append("Last Updated: " + psi_time[0] + " " + (psi_time[1]).split(":")[0] + (psi_time[1]).split(":")[1] + "hrs");

        $("#psi_west").append(psi_west);
        $("#psi_east").append(psi_east);
        $("#psi_central").append(psi_central);
        $("#psi_south").append(psi_south);
        $("#psi_north").append(psi_north);

        $("#psi_west").css('color', getPSIColour(psi_west));
        $("#psi_east").css('color', getPSIColour(psi_east));
        $("#psi_central").css('color', getPSIColour(psi_central));
        $("#psi_south").css('color', getPSIColour(psi_south));
        $("#psi_north").css('color', getPSIColour(psi_north));

    })

});

function getPSIColour(psi_value) {
    if (psi_value <= 50)
        return "green"
    else if (psi_value <= 100)
        return "cadetblue"
    else if (psi_value <= 200)
        return "rgb(250, 200, 0)"
    else if (psi_value <= 300)
        return "darkorange"
    else return "red"
}
function getPSIDescriptor(psi_value) {
    if (psi_value <= 50)
        return "Good"
    else if (psi_value <= 100)
        return "Moderate"
    else if (psi_value <= 200)
        return "Unhealthy"
    else if (psi_value <= 300)
        return "Very Unhealthy"
    else return "Hazardous"
}



/* --- PM2.5 --- */

var settings_pm25 = {
    "url": "https://api-open.data.gov.sg/v2/real-time/api/pm25",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_pm25).done(function (response) {

    var air_time = (response.data.items[0].updatedTimestamp).split("T")

    var air_west = response.data.items[0].readings.pm25_one_hourly.west
    var air_east = response.data.items[0].readings.pm25_one_hourly.east
    var air_central = response.data.items[0].readings.pm25_one_hourly.central
    var air_south = response.data.items[0].readings.pm25_one_hourly.south
    var air_north = response.data.items[0].readings.pm25_one_hourly.north

    var pm25_values = [air_west, air_east, air_central, air_south, air_north]
    var max = Math.max(...pm25_values)
    var min = Math.min(...pm25_values)
    var pm25_range = min + " - " + max
    $("#pm25_range").append(pm25_range)

    var pm25_desc = getPM25Descriptor(max)
    $("#pm25_desc").append("(" + pm25_desc + ")")

    const pm25_1hr = document.getElementById("pm25_1hr")
    pm25_1hr.addEventListener("click", function(){
        $("#pm25").show()
        $("#psi").hide()
        $("#pm25_1hr").css('background', '#ffffff')
        $("#psi_24hr").css('background', '#aaaaaa')

        $("#air_time").html("");
        $("#air_west").html("");
        $("#air_east").html("");
        $("#air_central").html("");
        $("#air_south").html("");
        $("#air_north").html("");

        $("#air_time").append("Last Updated: " + air_time[0] + " " + (air_time[1]).split(":")[0] + (air_time[1]).split(":")[1] + "hrs");

        $("#air_west").append(air_west);
        $("#air_east").append(air_east);
        $("#air_central").append(air_central);
        $("#air_south").append(air_south);
        $("#air_north").append(air_north);

        $("#air_west").css('color', getPM25Colour(air_west));
        $("#air_east").css('color', getPM25Colour(air_east));
        $("#air_central").css('color', getPM25Colour(air_central));
        $("#air_south").css('color', getPM25Colour(air_south));
        $("#air_north").css('color', getPM25Colour(air_north));
    })
});

function getPM25Colour(pm25_value) {
    if (pm25_value <= 55)
        return "green"
    else if (pm25_value <= 150)
        return "rgb(250, 200, 0)"
    else if (pm25_value <= 250)
        return "darkorange"
    else return "red"
}
function getPM25Descriptor(pm25_value) {
    if (pm25_value <= 55)
        return "Normal"
    else if (pm25_value <= 150)
        return "Elevated"
    else if (pm25_value <= 250)
        return "High"
    else return "Very High"
}




/* --- 24-hr WEATHER --- */

// retrieve data from api
var settings_weather = {
    "url": "https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_weather).done(function (response) {

    // General Details
    var forecast = response.data.records[0].general.forecast.text
    var humidity_low = response.data.records[0].general.relativeHumidity.low + "%"
    var humidity_high = response.data.records[0].general.relativeHumidity.high + "%"
    var temp_low = response.data.records[0].general.temperature.low + "°C"
    var temp_high = response.data.records[0].general.temperature.high + "°C"
    var wind_low = response.data.records[0].general.wind.speed.low
    var wind_high = response.data.records[0].general.wind.speed.high
    var wind_direction = response.data.records[0].general.wind.direction
    var weather_time = (response.data.records[0].updatedTimestamp).split("T")

    $("#main_forecast").append(forecast);
    $("#forecast").append(forecast);
    $("#humidity").append(humidity_low, " - ", humidity_high);
    $("#main_temperature").append(temp_low, " - ", temp_high);
    $("#temperature").append(temp_low, " - ", temp_high);
    $("#wind").append(wind_direction, ", ", wind_low, " - ", wind_high, "km/h");
    $("#weather_time").append("Last Updated: " + weather_time[0] + " " + (weather_time[1]).split(":")[0] + (weather_time[1]).split(":")[1] + "hrs");

    const weather24hr = document.getElementById("24hr_weather")
    weather24hr.addEventListener("click", function(){
        $("#weather").show()
        $("#outlook").hide()

        $("#24hr_weather").css('background', '#ffffff')
        $("#4day_outlook").css('background', '#aaaaaa')
        $("#period1").css('background', '#ffffff')
        $("#period2").css('background', '#ffffff')
        $("#period3").css('background', '#ffffff')

        $("#periodregion").hide();
    });

    // Display time periods
    var period1 = (response.data.records[0].periods[0].timePeriod.text)
    $("#period1").append(convertPeriodText(period1));
    var period2 = (response.data.records[0].periods[1].timePeriod.text)
    $("#period2").append(convertPeriodText(period2));
    var period3 = (response.data.records[0].periods[2].timePeriod.text)
    $("#period3").append(convertPeriodText(period3));

    // get input
    const time1 = document.getElementById("period1")
    time1.addEventListener("click", function(){
        var code = 0 
        $("#periodregion").show()
        $("#period1").css('background', '#ffffff')
        $("#period2").css('background', '#aaaaaa')
        $("#period3").css('background', '#aaaaaa')

        $("#period").html("");
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var period = (response.data.records[0].periods[code].timePeriod.text)
        $("#period").append(convertPeriodText(period));
        var time = (response.data.records[0].periods[code].timePeriod.text)
        $("#time").append(time);

        var west = response.data.records[0].periods[code].regions.west.text
        var east = response.data.records[0].periods[code].regions.east.text
        var central = response.data.records[0].periods[code].regions.central.text
        var south = response.data.records[0].periods[code].regions.south.text
        var north = response.data.records[0].periods[code].regions.north.text

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

    const time2 = document.getElementById("period2")
    time2.addEventListener("click", function(){
        var code = 1 
        $("#periodregion").show()
        $("#period1").css('background', '#aaaaaa')
        $("#period2").css('background', '#ffffff')
        $("#period3").css('background', '#aaaaaa')

        $("#period").html("");
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var period = (response.data.records[0].periods[code].timePeriod.text)
        $("#period").append(convertPeriodText(period));
        var time = (response.data.records[0].periods[code].timePeriod.text)
        $("#time").append(time);

        var west = response.data.records[0].periods[code].regions.west.text
        var east = response.data.records[0].periods[code].regions.east.text
        var central = response.data.records[0].periods[code].regions.central.text
        var south = response.data.records[0].periods[code].regions.south.text
        var north = response.data.records[0].periods[code].regions.north.text

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

    const time3 = document.getElementById("period3")
    time3.addEventListener("click", function(){
        var code = 2     
        $("#periodregion").show()
        $("#period1").css('background', '#aaaaaa')
        $("#period2").css('background', '#aaaaaa')
        $("#period3").css('background', '#ffffff')

        $("#period").html("");
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var period = (response.data.records[0].periods[code].timePeriod.text)
        $("#period").append(convertPeriodText(period));
        var time = (response.data.records[0].periods[code].timePeriod.text)
        $("#time").append(time);

        var west = response.data.records[0].periods[code].regions.west.text
        var east = response.data.records[0].periods[code].regions.east.text
        var central = response.data.records[0].periods[code].regions.central.text
        var south = response.data.records[0].periods[code].regions.south.text
        var north = response.data.records[0].periods[code].regions.north.text

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

});

function convertPeriodText(periodText) {
    var textContent = periodText.split(" ");
    if (textContent[0] == "Midday")
        return "Afternoon"
    else if (textContent[1] == "am")
        return "Morning"
    else if (textContent[1] == "pm" || textContent[0] == "Midnight")
        return "Night"
}



/* --- 4-day OUTLOOK --- */

// retrieve data from api
var settings_outlook = {
    "url": "https://api-open.data.gov.sg/v2/real-time/api/four-day-outlook",
    "method": "GET",
    "timeout": 0,
};

$.ajax(settings_outlook).done(function (response) {

    var outlook_time = (response.data.records[0].updatedTimestamp).split("T")
    $("#outlook_time").append("Last Updated: " + outlook_time[0] + " " + (outlook_time[1]).split(":")[0] + (outlook_time[1]).split(":")[1] + "hrs");

    const outlook4day = document.getElementById("4day_outlook")
    outlook4day.addEventListener("click", function(){
        $("#outlook").show()
        $("#weather").hide()

        $("#4day_outlook").css('background', '#ffffff')
        $("#24hr_weather").css('background', '#aaaaaa')
        $("#period1").css('background', '#ffffff')
        $("#period2").css('background', '#ffffff')
        $("#period3").css('background', '#ffffff')

        $("#day1").html("");
        $("#day2").html("");
        $("#day3").html("");
        $("#day4").html("");
        $("#forecast1").html("");
        $("#forecast2").html("");
        $("#forecast3").html("");
        $("#forecast4").html("");
        $("#forecast_summary1").html("");
        $("#forecast_summary2").html("");
        $("#forecast_summary3").html("");
        $("#forecast_summary4").html("");
        $("#temp1").html("");
        $("#temp2").html("");
        $("#temp3").html("");
        $("#temp4").html("");
        $("#humidity1").html("");
        $("#humidity2").html("");
        $("#humidity3").html("");
        $("#humidity4").html("");
        $("#wind1").html("");
        $("#wind2").html("");
        $("#wind3").html("");
        $("#wind4").html("");

        var day1 = response.data.records[0].forecasts[0].day
        $("#day1").append(day1);
        var day2 = response.data.records[0].forecasts[1].day
        $("#day2").append(day2);
        var day3 = response.data.records[0].forecasts[2].day
        $("#day3").append(day3);
        var day4 = response.data.records[0].forecasts[3].day
        $("#day4").append(day4);

        var forecast1 = response.data.records[0].forecasts[0].forecast.text
        $("#forecast1").append(forecast1);
        var forecast2 = response.data.records[0].forecasts[1].forecast.text
        $("#forecast2").append(forecast2);
        var forecast3 = response.data.records[0].forecasts[2].forecast.text
        $("#forecast3").append(forecast3);
        var forecast4 = response.data.records[0].forecasts[3].forecast.text
        $("#forecast4").append(forecast4);

        var forecast_summary1 = response.data.records[0].forecasts[0].forecast.summary
        $("#forecast_summary1").append(forecast_summary1);
        var forecast_summary2 = response.data.records[0].forecasts[1].forecast.summary
        $("#forecast_summary2").append(forecast_summary2);
        var forecast_summary3 = response.data.records[0].forecasts[2].forecast.summary
        $("#forecast_summary3").append(forecast_summary3);
        var forecast_summary4 = response.data.records[0].forecasts[3].forecast.summary
        $("#forecast_summary4").append(forecast_summary4);

        var temp1_low = response.data.records[0].forecasts[0].temperature.low + "°C"
        var temp1_high = response.data.records[0].forecasts[0].temperature.low + "°C"
        $("#temp1").append(temp1_low, " - ", temp1_high);
        var temp2_low = response.data.records[0].forecasts[1].temperature.low + "°C"
        var temp2_high = response.data.records[0].forecasts[1].temperature.low + "°C"
        $("#temp2").append(temp2_low, " - ", temp2_high);
        var temp3_low = response.data.records[0].forecasts[2].temperature.low + "°C"
        var temp3_high = response.data.records[0].forecasts[2].temperature.low + "°C"
        $("#temp3").append(temp3_low, " - ", temp3_high);
        var temp4_low = response.data.records[0].forecasts[3].temperature.low + "°C"
        var temp4_high = response.data.records[0].forecasts[3].temperature.low + "°C"
        $("#temp4").append(temp4_low, " - ", temp4_high);

        var humidity1_low = response.data.records[0].forecasts[0].relativeHumidity.low + "%"
        var humidity1_high = response.data.records[0].forecasts[0].relativeHumidity.low + "%"
        $("#humidity1").append(humidity1_low, " - ", humidity1_high);
        var humidity2_low = response.data.records[0].forecasts[1].relativeHumidity.low + "%"
        var humidity2_high = response.data.records[0].forecasts[1].relativeHumidity.low + "%"
        $("#humidity2").append(humidity2_low, " - ", humidity2_high);
        var humidity3_low = response.data.records[0].forecasts[2].relativeHumidity.low + "%"
        var humidity3_high = response.data.records[0].forecasts[2].relativeHumidity.low + "%"
        $("#humidity3").append(humidity3_low, " - ", humidity3_high);
        var humidity4_low = response.data.records[0].forecasts[3].relativeHumidity.low + "%"
        var humidity4_high = response.data.records[0].forecasts[3].relativeHumidity.low + "%"
        $("#humidity4").append(humidity4_low, " - ", humidity4_high);

        var wind1 = response.data.records[0].forecasts[0].wind.direction
        var wind1_low = response.data.records[0].forecasts[0].wind.speed.low
        var wind1_high = response.data.records[0].forecasts[0].wind.speed.low 
        $("#wind1").append(wind1, ", ", wind1_low, " - ", wind1_high, "km/h");
        var wind2 = response.data.records[0].forecasts[1].wind.direction
        var wind2_low = response.data.records[0].forecasts[1].wind.speed.low 
        var wind2_high = response.data.records[0].forecasts[1].wind.speed.low 
        $("#wind2").append(wind2, ", ", wind2_low, " - ", wind2_high, "km/h");
        var wind3 = response.data.records[0].forecasts[2].wind.direction
        var wind3_low = response.data.records[0].forecasts[2].wind.speed.low 
        var wind3_high = response.data.records[0].forecasts[2].wind.speed.low
        $("#wind3").append(wind3, ", ", wind3_low, " - ", wind3_high, "km/h");
        var wind4 = response.data.records[0].forecasts[3].wind.direction
        var wind4_low = response.data.records[0].forecasts[3].wind.speed.low 
        var wind4_high = response.data.records[0].forecasts[3].wind.speed.low
        $("#wind4").append(wind4, ", ", wind4_low, " - ", wind4_high, "km/h");

    });
});