// get and display current Date 
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let currentDate = new Date()
let formatDay = days[currentDate.getDay()];
let formatDate = currentDate.getDate() + " " + months[currentDate.getMonth()] + " " + currentDate.getFullYear();
$("#currentDate").html(`Welcome! Today is ${formatDay}, ${formatDate}`);

const aq_btn = document.getElementById("aq_btn")
aq_btn.addEventListener("click", function(){
    $("#air_quality").show()
    $("#weather_forecast").hide()
    $("#pm25").hide();
    $("#psi").hide();
    $("#periodregion").hide();
});

const wf_btn = document.getElementById("wf_btn")
wf_btn.addEventListener("click", function(){
    $("#weather_forecast").show()
    $("#air_quality").hide()
    $("#pm25").hide();
    $("#psi").hide();
    $("#periodregion").hide();
});


// retrieve data from api
var settings_weather = {
    "url": "https://api.data.gov.sg/v1/environment/24-hour-weather-forecast",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_weather).done(function (response) {

    // General Details
    var forecast = response.items[0].general.forecast
    var humidity_low = response.items[0].general.relative_humidity.low + "%"
    var humidity_high = response.items[0].general.relative_humidity.high + "%"
    var temp_low = response.items[0].general.temperature.low + "°C"
    var temp_high = response.items[0].general.temperature.high + "°C"
    var wind_low = response.items[0].general.wind.speed.low + "km/h"
    var wind_high = response.items[0].general.wind.speed.high + "km/h"
    var wind_direction = response.items[0].general.wind.direction

    $("#forecast").append(forecast);
    $("#humidity").append(humidity_low, " - ", humidity_high);
    $("#temperature").append(temp_low, " - ", temp_high);
    $("#wind").append(wind_low, " - ", wind_high);
    $("#wind_direction").append("Direction: ", wind_direction);

    // Display time periods
    var time1_start = (response.items[0].periods[0].time.start).split("T")
    var time1_end = (response.items[0].periods[0].time.end).split("T")

    $("#time1").append(time1_start[0] + " " + (time1_start[1]).split(":")[0] + (time1_start[1]).split(":")[1] + "hrs");
    $("#time1").append(" to ");
    $("#time1").append(time1_end[0] + " " + (time1_end[1]).split(":")[0] + (time1_end[1]).split(":")[1] + "hrs");

    var time2_start = (response.items[0].periods[1].time.start).split("T")
    var time2_end = (response.items[0].periods[1].time.end).split("T")

    $("#time2").append(time2_start[0] + " " + (time2_start[1]).split(":")[0] + (time2_start[1]).split(":")[1] + "hrs");
    $("#time2").append(" to ");
    $("#time2").append(time2_end[0] + " " + (time2_end[1]).split(":")[0] + (time2_end[1]).split(":")[1] + "hrs");

    var time3_start = (response.items[0].periods[2].time.start).split("T")
    var time3_end = (response.items[0].periods[2].time.end).split("T")

    $("#time3").append(time3_start[0] + " " + (time3_start[1]).split(":")[0] + (time3_start[1]).split(":")[1] + "hrs");
    $("#time3").append(" to ");
    $("#time3").append(time3_end[0] + " " + (time3_end[1]).split(":")[0] + (time3_end[1]).split(":")[1] + "hrs");

    // get input
    const time1 = document.getElementById("time1")
    time1.addEventListener("click", function(){
        var code = 0 
        $("#periodregion").show()
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var time_start = (response.items[0].periods[code].time.start).split("T")
        var time_end = (response.items[0].periods[code].time.end).split("T")

        $("#time").append(time_start[0] + " " + (time_start[1]).split(":")[0] + (time_start[1]).split(":")[1] + "hrs");
        $("#time").append(" to ");
        $("#time").append(time_end[0] + " " + (time_end[1]).split(":")[0] + (time_end[1]).split(":")[1] + "hrs");

        var west = response.items[0].periods[code].regions.west
        var east = response.items[0].periods[code].regions.east
        var central = response.items[0].periods[code].regions.central
        var south = response.items[0].periods[code].regions.south
        var north = response.items[0].periods[code].regions.north

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

    const time2 = document.getElementById("time2")
    time2.addEventListener("click", function(){
        var code = 1 
        $("#periodregion").show()
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var time_start = (response.items[0].periods[code].time.start).split("T")
        var time_end = (response.items[0].periods[code].time.end).split("T")

        $("#time").append(time_start[0] + " " + (time_start[1]).split(":")[0] + (time_start[1]).split(":")[1] + "hrs");
        $("#time").append(" to ");
        $("#time").append(time_end[0] + " " + (time_end[1]).split(":")[0] + (time_end[1]).split(":")[1] + "hrs");

        var west = response.items[0].periods[code].regions.west
        var east = response.items[0].periods[code].regions.east
        var central = response.items[0].periods[code].regions.central
        var south = response.items[0].periods[code].regions.south
        var north = response.items[0].periods[code].regions.north

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

    const time3 = document.getElementById("time3")
    time3.addEventListener("click", function(){
        var code = 2     
        $("#periodregion").show()
        $("#time").html("");
        $("#west").html("");
        $("#east").html("");
        $("#central").html("");
        $("#south").html("");
        $("#north").html("");

        // display data based on input
        var time_start = (response.items[0].periods[code].time.start).split("T")
        var time_end = (response.items[0].periods[code].time.end).split("T")

        $("#time").append(time_start[0] + " " + (time_start[1]).split(":")[0] + (time_start[1]).split(":")[1] + "hrs");
        $("#time").append(" to ");
        $("#time").append(time_end[0] + " " + (time_end[1]).split(":")[0] + (time_end[1]).split(":")[1] + "hrs");

        var west = response.items[0].periods[code].regions.west
        var east = response.items[0].periods[code].regions.east
        var central = response.items[0].periods[code].regions.central
        var south = response.items[0].periods[code].regions.south
        var north = response.items[0].periods[code].regions.north

        $("#west").append(west);
        $("#east").append(east);
        $("#central").append(central);
        $("#south").append(south);
        $("#north").append(north);
    })

});

var settings_psi = {
    "url": "https://api.data.gov.sg/v1/environment/psi",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_psi).done(function (response) {

    const psi_24hr = document.getElementById("psi_24hr")
    psi_24hr.addEventListener("click", function(){
        $("#psi").show()
        $("#pm25").hide()
        $("#psi_time").html("");
        $("#psi_west").html("");
        $("#psi_east").html("");
        $("#psi_central").html("");
        $("#psi_south").html("");
        $("#psi_north").html("");

        var psi_time = (response.items[0].timestamp).split("T")
        $("#psi_time").append("Last Updated: " + psi_time[0] + " " + (psi_time[1]).split(":")[0] + (psi_time[1]).split(":")[1] + "hrs");

        var psi_west = response.items[0].readings.psi_twenty_four_hourly.west
        var psi_east = response.items[0].readings.psi_twenty_four_hourly.east
        var psi_central = response.items[0].readings.psi_twenty_four_hourly.central
        var psi_south = response.items[0].readings.psi_twenty_four_hourly.south
        var psi_north = response.items[0].readings.psi_twenty_four_hourly.north

        $("#psi_west").append(psi_west);
        $("#psi_east").append(psi_east);
        $("#psi_central").append(psi_central);
        $("#psi_south").append(psi_south);
        $("#psi_north").append(psi_north);
    })

});

var settings_pm25 = {
    "url": "https://api.data.gov.sg/v1/environment/pm25",
    "method": "GET",
    "timeout": 0,
};
  
$.ajax(settings_pm25).done(function (response) {

    const pm25_1hr = document.getElementById("pm25_1hr")
    pm25_1hr.addEventListener("click", function(){
        $("#pm25").show()
        $("#psi").hide()
        $("#air_time").html("");
        $("#air_west").html("");
        $("#air_east").html("");
        $("#air_central").html("");
        $("#air_south").html("");
        $("#air_north").html("");

        var air_time = (response.items[0].timestamp).split("T")
        $("#air_time").append("Last Updated: " + air_time[0] + " " + (air_time[1]).split(":")[0] + (air_time[1]).split(":")[1] + "hrs");

        var air_west = response.items[0].readings.pm25_one_hourly.west
        var air_east = response.items[0].readings.pm25_one_hourly.east
        var air_central = response.items[0].readings.pm25_one_hourly.central
        var air_south = response.items[0].readings.pm25_one_hourly.south
        var air_north = response.items[0].readings.pm25_one_hourly.north

        $("#air_west").append(air_west);
        $("#air_east").append(air_east);
        $("#air_central").append(air_central);
        $("#air_south").append(air_south);
        $("#air_north").append(air_north);
    })
});