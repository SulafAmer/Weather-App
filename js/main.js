var currentDay=document.getElementById("currentDay");
var currentDate=document.getElementById("currentDate");
var city=document.getElementById("city");
var currentTemp=document.getElementById("currentTemp");
var curentStatus=document.getElementById("curentStatus");
var secondDay=document.getElementById("secondDay")
var secondDayGreaterTemp=document.getElementById("secondDayGreaterTemp")
var secondDayLittleTemp=document.getElementById("secondDayLittleTemp")
var secondDayCondition=document.getElementById("secondDayCondition")
var thirdDay=document.getElementById("thirdDay")
var thirdDayGreaterTemp=document.getElementById("thirdDayGreaterTemp")
var thirdDayLittleTemp=document.getElementById("thirdDayLittleTemp")
var thirdDayCondition=document.getElementById("thirdDayCondition")
var firsrtDayIcon=document.getElementById("firstCI")
var secondDayIcon=document.getElementById("secondCI")
var thirdDayIcon=document.getElementById("thirdCI")
var searchInput=document.getElementById("searchInput")
var forecastsOne1=document.getElementById("forecastsOne1")
var forecastsOne2=document.getElementById("forecastsOne2")
var forecastsOne3=document.getElementById("forecastsOne3")
var latitude;
var longitude;
var locationUrl;
var apiDataCurrent;


setUrl(`https://api.weatherapi.com/v1/forecast.json?key=febc9ecb4ea64aee843183554251309&q=london&days=3&aqi=yes&alerts=yes`)
getLocation();

searchInput.addEventListener("input",function(){
  setUrl(`https://api.weatherapi.com/v1/forecast.json?key=febc9ecb4ea64aee843183554251309&q=${searchInput.value.toLowerCase()}&days=3&aqi=yes&alerts=yes`);
})
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(success,error);
  } else {
    x.innerHTML = "Geolocation is not supported by this browser";
  }
}
function success(position) {
  latitude= position.coords.latitude ;
  longitude=position.coords.longitude;
  setUrl(`https://api.weatherapi.com/v1/forecast.json?key=febc9ecb4ea64aee843183554251309&q=${latitude},${longitude}&days=3&aqi=yes&alerts=yes`);
  
  
}
function error() {
  setUrl(`https://api.weatherapi.com/v1/forecast.json?key=febc9ecb4ea64aee843183554251309&q=london&days=3&aqi=yes&alerts=yes`)
}
async function setUrl(url){
var apiUrlCurrent=await fetch(url)
 apiDataCurrent=await apiUrlCurrent.json();
 setData();
}
function setData(){
if(apiDataCurrent.error==undefined){
currentDay.innerHTML=dayFormat(apiDataCurrent.forecast.forecastday[0].date);
currentDate.innerHTML=dateFormat(apiDataCurrent.forecast.forecastday[0].date);
city.innerHTML=apiDataCurrent.location.name;
currentTemp.innerHTML=apiDataCurrent.current.temp_c+"oC"; 
curentStatus.innerHTML=apiDataCurrent.current.condition.text; 
firsrtDayIcon.setAttribute("src","https:"+apiDataCurrent.current.condition.icon)
forecastsOne1.innerHTML=apiDataCurrent.forecast.forecastday[0].day.daily_chance_of_rain+"%";
forecastsOne2.innerHTML=apiDataCurrent.current.wind_kph+"km/h";
forecastsOne3.innerHTML=windDir(apiDataCurrent.current.wind_degree);

secondDay.innerHTML=dayFormat(apiDataCurrent.forecast.forecastday[1].date); 
secondDayGreaterTemp.innerHTML=apiDataCurrent.forecast.forecastday[1].day.maxtemp_c+"oC"; 
secondDayLittleTemp.innerHTML=apiDataCurrent.forecast.forecastday[1].day.mintemp_c+"oC"; 
secondDayCondition.innerHTML=apiDataCurrent.forecast.forecastday[1].day.condition.text; 
secondDayIcon.setAttribute("src","https:"+apiDataCurrent.forecast.forecastday[1].day.condition.icon);

thirdDay.innerHTML=dayFormat(apiDataCurrent.forecast.forecastday[2].date);
thirdDayGreaterTemp.innerHTML=apiDataCurrent.forecast.forecastday[2].day.maxtemp_c+"oC"; 
thirdDayLittleTemp.innerHTML=apiDataCurrent.forecast.forecastday[2].day.mintemp_c+"oC"; 
thirdDayCondition.innerHTML=apiDataCurrent.forecast.forecastday[2].day.condition.text; 
thirdDayIcon.setAttribute("src","https:"+apiDataCurrent.forecast.forecastday[2].day.condition.icon);
}
}


function dayFormat(day){
let dateStr = day;
let date = new Date(dateStr);
let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let dayName = days[date.getDay()]; 
return dayName;
}
function dateFormat(date){
let dateStrTwo = date;
let dateTwo = new Date(dateStrTwo);
let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
let formattedDate = `${dateTwo.getDate()} ${months[dateTwo.getMonth()]}`;
return formattedDate;
}
function windDir(dir){
  if (dir>= 45 && dir< 135) {
    return "East"; 
  } else if (dir>= 135 && dir< 225) {
    return "South"; 
  } else if (dir>= 225 && dir< 315) {
    return "West"; 
  } else {
    return "North"; 
  }
}