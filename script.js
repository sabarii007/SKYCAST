const API_KEY = "7e77a5b0f46e6ce586c5e14fc7d85880";

const $ = (id) => document.getElementById(id);

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = $("city").value.trim();
  if (!city) return;

  $("status").textContent = "Loading...";
  $("result").hidden = true;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);

    if (res.status === 404) throw new Error("City not found");
    if (res.status === 401) throw new Error("Invalid API key");
    if (!res.ok) throw new Error("Something went wrong");

    const data = await res.json();

    $("name").textContent = `${data.name}, ${data.sys.country}`;
    $("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    $("icon").alt = data.weather[0].description;
    $("temp").textContent = `${Math.round(data.main.temp)}°C`;
    $("desc").textContent = data.weather[0].description;
    $("humidity").textContent = data.main.humidity;
    $("wind").textContent = Math.round(data.wind.speed * 3.6);

    $("status").textContent = "";
    $("result").hidden = false;
  } catch (err) {
    $("status").textContent = err.message;
  }
});