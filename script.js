// get and display current Date 
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let currentDate = new Date()
let formatDay = days[currentDate.getDay()];
let formatDate = currentDate.getDate() + " " + months[currentDate.getMonth()] + " " + currentDate.getFullYear();
$("#currentDate").html(`Welcome! Today is ${formatDay}, ${formatDate}.`);

/* --- DRAW SG MAP --- */
const W = 1000, H = 750;
const wrapper = document.getElementById('map');
const svg = d3.select('#svg');
const contents = {};

// Which planning areas belong to which region
const REGIONS = {
  'CENTRAL': { color: '#fde68a', areas: [
    'BISHAN', 'BUKIT TIMAH', 'GEYLANG', 'KALLANG', 'MARINE PARADE', 'NEWTON',
    'NOVENA', 'ORCHARD', 'RIVER VALLEY', 'ROCHOR', 'TANGLIN', 'TOA PAYOH'] },
  'SOUTH': { color: '#fbcfe8', areas: [
    'BUKIT MERAH', 'DOWNTOWN CORE', 'MARINA EAST', 'MARINA SOUTH', 'MUSEUM',
    'OUTRAM', 'QUEENSTOWN', 'SINGAPORE RIVER', 'SOUTHERN ISLANDS', 'STRAITS VIEW'] },
  'EAST': { color: '#bbf7d0', areas: [
    'BEDOK', 'CHANGI', 'CHANGI BAY', 'PASIR RIS', 'PAYA LEBAR', 'TAMPINES'] },
  'NORTH': { color: '#bfdbfe', areas: [
    'CENTRAL WATER CATCHMENT', 'LIM CHU KANG', 'MANDAI', 'SEMBAWANG', 'SIMPANG',
    'SUNGEI KADUT', 'WOODLANDS', 'YISHUN', 'ANG MO KIO', 'HOUGANG', 'PUNGGOL', 
    'SELETAR', 'SENGKANG', 'SERANGOON'] },
  'WEST': { color: '#fed7aa', areas: [
    'BOON LAY', 'BUKIT BATOK', 'BUKIT PANJANG', 'CHOA CHU KANG', 'CLEMENTI',
    'JURONG EAST', 'JURONG WEST', 'PIONEER', 'TENGAH', 'TUAS', 'WESTERN ISLANDS',
    'WESTERN WATER CATCHMENT'] },
};

// Islands would drag the box position away from the mainland, so skip them
const IGNORE_FOR_CENTRE = ['SOUTHERN ISLANDS', 'WESTERN ISLANDS', 'NORTH-EASTERN ISLANDS'];

// Box offsets from the computed centre, in % of map width (x) and height (y).
// +x moves right, +y moves down.
const nudge = {
  'NORTH':      { x: 2,  y: -12 },   // up, away from the centre of the island
  'EAST':       { x: 2,  y: -2  },   // right and down, towards Changi
  'WEST':       { x: -1, y: -4.5  },   // left, out into Jurong
  'CENTRAL':    { x: -2,  y: -9 },   // up, so it doesn't sit on South
  'SOUTH':      { x: 3.5,  y: 6  },   // down, towards the southern coast
};

// Build area name -> region lookup
const areaToRegion = {};
for (const [region, cfg] of Object.entries(REGIONS)) {
    cfg.areas.forEach(a => (areaToRegion[a] = region));
}

fetch('resources/MasterPlan2019PlanningAreaBoundaryNoSea.geojson')
    .then(r => r.json())
    .then(draw)
    .catch(err => console.error("Failed to load data:", err));

function draw(geo) {
    displayRemarks();
    
    const projection = d3.geoIdentity().reflectY(true).fitSize([W, H], geo);
    const path = d3.geoPath(projection);

    // 1. Draw every planning area, coloured by its region
    svg.selectAll('path')
        .data(geo.features)
        .join('path')
        .attr('class', 'area')
        .attr('d', path)
        .append('title');
        // .text(f => `${getArea(f)} (${areaToRegion[getArea(f)] || 'unassigned'})`);

    // 2. One box per region, placed at the centre of its planning areas
    for (const [region, cfg] of Object.entries(REGIONS)) {
        const group = {
            type: 'FeatureCollection',
            features: geo.features.filter(f => {
                const a = getArea(f);
                return cfg.areas.includes(a) && !IGNORE_FOR_CENTRE.includes(a);
            }),
        };
        const [cx, cy] = path.centroid(group);
        const n = nudge[region] || { x: 0, y: 0 };

        const box = document.createElement('div');
        box.className = 'region-box';
        box.dataset.region = region;
        box.style.left = (cx / W * 100 + n.x) + '%';
        box.style.top  = (cy / H * 100 + n.y) + '%';
        box.innerHTML = `<p>${region}</p><div class="content"></div>`;
        wrapper.appendChild(box);
        contents[region] = box.querySelector('.content');
    }
};

// Name of a planning area; handles both property layouts
function getArea(f) {
    const p = f.properties;
    if (p.PLN_AREA_N) return p.PLN_AREA_N.toUpperCase();
    const m = /<th>PLN_AREA_N<\/th>\s*<td>(.*?)<\/td>/i.exec(p.Description || '');
    return m ? m[1].toUpperCase() : '';
}

function addData(region, text, element) {
    const line = document.createElement(element);
    line.textContent = text;
    if (contents[region].children.length >= 1) {
        while (contents[region].hasChildNodes())
            contents[region].removeChild(contents[region].firstChild);
    }
    if (contents[region].children.length < 1)
        contents[region].appendChild(line);
}

function displayRemarks() {
    $("#remarks").html(`
        Weather forecast data are retrieved from NEA via data.gov.sg <br>`);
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
        $("#period1").css('background', 'beige')
        $("#period2").css('background', '#aaaaaa')
        $("#period3").css('background', '#aaaaaa')

        $("#period").html("");
        $("#time").html("");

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

        addData('NORTH', north, 'p');
        addData('SOUTH', south, 'p');
        addData('EAST', east, 'p');
        addData('WEST', west, 'p');
        addData('CENTRAL', central, 'p');
    })

    const time2 = document.getElementById("period2")
    time2.addEventListener("click", function(){
        var code = 1 
        $("#periodregion").show()
        $("#period1").css('background', '#aaaaaa')
        $("#period2").css('background', 'beige')
        $("#period3").css('background', '#aaaaaa')

        $("#period").html("");
        $("#time").html("");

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

        addData('NORTH', north, 'p');
        addData('SOUTH', south, 'p');
        addData('EAST', east, 'p');
        addData('WEST', west, 'p');
        addData('CENTRAL', central, 'p');
    })

    const time3 = document.getElementById("period3")
    time3.addEventListener("click", function(){
        var code = 2     
        $("#periodregion").show()
        $("#period1").css('background', '#aaaaaa')
        $("#period2").css('background', '#aaaaaa')
        $("#period3").css('background', 'beige')

        $("#period").html("");
        $("#time").html("");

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

        addData('NORTH', north, 'p');
        addData('SOUTH', south, 'p');
        addData('EAST', east, 'p');
        addData('WEST', west, 'p');
        addData('CENTRAL', central, 'p');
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

    $("#outlook").show()
    $("#weather").hide()

    $("#4day_outlook").css('background', '#ffffff')
    $("#24hr_weather").css('background', '#aaaaaa')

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
    var temp1_high = response.data.records[0].forecasts[0].temperature.high + "°C"
    $("#temp1").append(temp1_low, " - ", temp1_high);
    var temp2_low = response.data.records[0].forecasts[1].temperature.low + "°C"
    var temp2_high = response.data.records[0].forecasts[1].temperature.high + "°C"
    $("#temp2").append(temp2_low, " - ", temp2_high);
    var temp3_low = response.data.records[0].forecasts[2].temperature.low + "°C"
    var temp3_high = response.data.records[0].forecasts[2].temperature.high + "°C"
    $("#temp3").append(temp3_low, " - ", temp3_high);
    var temp4_low = response.data.records[0].forecasts[3].temperature.low + "°C"
    var temp4_high = response.data.records[0].forecasts[3].temperature.high + "°C"
    $("#temp4").append(temp4_low, " - ", temp4_high);

    var humidity1_low = response.data.records[0].forecasts[0].relativeHumidity.low + "%"
    var humidity1_high = response.data.records[0].forecasts[0].relativeHumidity.high + "%"
    $("#humidity1").append(humidity1_low, " - ", humidity1_high);
    var humidity2_low = response.data.records[0].forecasts[1].relativeHumidity.low + "%"
    var humidity2_high = response.data.records[0].forecasts[1].relativeHumidity.high + "%"
    $("#humidity2").append(humidity2_low, " - ", humidity2_high);
    var humidity3_low = response.data.records[0].forecasts[2].relativeHumidity.low + "%"
    var humidity3_high = response.data.records[0].forecasts[2].relativeHumidity.high + "%"
    $("#humidity3").append(humidity3_low, " - ", humidity3_high);
    var humidity4_low = response.data.records[0].forecasts[3].relativeHumidity.low + "%"
    var humidity4_high = response.data.records[0].forecasts[3].relativeHumidity.high + "%"
    $("#humidity4").append(humidity4_low, " - ", humidity4_high);

    var wind1 = response.data.records[0].forecasts[0].wind.direction
    var wind1_low = response.data.records[0].forecasts[0].wind.speed.low
    var wind1_high = response.data.records[0].forecasts[0].wind.speed.high 
    $("#wind1").append(wind1, ", ", wind1_low, " - ", wind1_high, "km/h");
    var wind2 = response.data.records[0].forecasts[1].wind.direction
    var wind2_low = response.data.records[0].forecasts[1].wind.speed.low 
    var wind2_high = response.data.records[0].forecasts[1].wind.speed.high 
    $("#wind2").append(wind2, ", ", wind2_low, " - ", wind2_high, "km/h");
    var wind3 = response.data.records[0].forecasts[2].wind.direction
    var wind3_low = response.data.records[0].forecasts[2].wind.speed.low 
    var wind3_high = response.data.records[0].forecasts[2].wind.speed.high
    $("#wind3").append(wind3, ", ", wind3_low, " - ", wind3_high, "km/h");
    var wind4 = response.data.records[0].forecasts[3].wind.direction
    var wind4_low = response.data.records[0].forecasts[3].wind.speed.low 
    var wind4_high = response.data.records[0].forecasts[3].wind.speed.high
    $("#wind4").append(wind4, ", ", wind4_low, " - ", wind4_high, "km/h");

});