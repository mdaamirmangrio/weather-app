let inp = document.querySelector('input');
let btn = document.querySelector('button');
let temp = document.querySelector('#temperature');
let hum = document.querySelector('#humidity');
let wind = document.querySelector('#wind-speed');
let des = document.querySelector('#description');
let h1 = document.querySelector('#city');
let resbox = document.querySelector('.weather-info');
let error = document.querySelector('#error');
resbox.style.display='none'; 
inpbox = document.querySelector('.weather-container');
inpbox.classList.add('jscontainer');
error.style.fontWeight='bold';
 

btn.addEventListener("click", async () => {
   if(inp.value==''){
      alert("Please Enter a city name..")
      error.style.display='none';
   }
     else {
   try { 
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${inp.value}&appid=7526ec34635ddb2829da57a3a94842ba&units=metric`;
    error.style.display='block';
    error.innerText = 'Searching...';
    error.style.color = 'blue';
    let res = await fetch(url);
    let data = await res.json();
    error.style.display='none';
    inpbox.classList.remove('jscontainer');
    resbox.style.removeProperty('display');
    h1.innerText=inp.value.toUpperCase();
     inp.value='';
    temp.innerHTML=`<i class="fa-solid fa-temperature-quarter"></i> Temperature: ${data.main.temp}°C`;
    hum.innerHTML=`<i class="fa-solid fa-cloud-moon"></i> Humidity: ${data.main.humidity}%`;
    wind.innerHTML=`<i class="fa-solid fa-wind"></i> Wind Speed: ${data.wind.speed} m/s`;
    des.innerHTML = ` <i class="fa-solid fa-cloud-moon-rain"></i> Sky: ${data.weather[0].description}`;
    }
   catch {
    resbox.style.display = 'none'; 
    error.style.display = 'block';  
    inpbox.classList.add('jscontainer'); 
    error.innerText = 'Enter correct or check your connection..';
    error.style.color = 'red';
    
}
}
});