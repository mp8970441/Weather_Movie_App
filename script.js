function showTab(name, event) {
  document.querySelectorAll('.panel').forEach(p => {
    p.classList.remove('active');
  });

  document.querySelectorAll('.tab').forEach(t => {
    t.classList.remove('active');
  });

  document.getElementById(name).classList.add('active');
  event.target.classList.add('active');
}

// Weather
async function getWeather() {
  const key = document.getElementById('w-key').value.trim();
  const city = document.getElementById('w-city').value.trim();
  const err = document.getElementById('w-error');
  const res = document.getElementById('w-result');

  err.textContent = '';
  res.innerHTML = '';

  if (!key || !city) {
    err.textContent = 'Please enter API key and city name.';
    return;
  }

  try {
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`;

    const data = await fetch(url).then(r => r.json());

    if (data.cod != 200)
      throw new Error(data.message);

    res.innerHTML = `
      <div class="result">
        <h2>${data.name}, ${data.sys.country}</h2>
        <div class="weather-temp">
          ${Math.round(data.main.temp)}°C
        </div>

        <div class="weather-info">
          <p>☁️ ${data.weather[0].description}</p>
          <p>💧 Humidity: ${data.main.humidity}%</p>
          <p>💨 Wind: ${data.wind.speed} m/s</p>
          <p>🌡️ Feels like:${Math.round(data.main.feels_like)}°C</p>
        </div>
      </div>`;
  }
  catch(e) {
    err.textContent = "Error: " + e.message;
  }
}

// Movies
async function getMovies() {
  const key = document.getElementById('m-key').value.trim();
  const title = document.getElementById('m-title').value.trim();
  const err = document.getElementById('m-error');
  const res = document.getElementById('m-result');

  err.textContent = '';
  res.innerHTML = '';

  if (!key || !title) {
    err.textContent = 'Please enter API key and movie title.';
    return;
  }

  try {
    const url =`https://www.omdbapi.com/?s=${encodeURIComponent(title)}&apikey=${key}`;

    const data = await fetch(url).then(r => r.json());

    if (data.Response === 'False')
      throw new Error(data.Error);

    const cards = data.Search.map(m => `
      <div class="movie-card">
        <img src="${
          m.Poster !== 'N/A'
          ? m.Poster
          : 'https://via.placeholder.com/140x200?text=No+Image'
        }">

        <div class="info">
          <b>${m.Title}</b>
          <span>${m.Year}</span>
          <span class="type">${m.Type}</span>
        </div>
      </div>
    `).join('');

    res.innerHTML =
      `<div class="movie-grid">${cards}</div>`;
  }
  catch(e) {
    err.textContent = "Error: " + e.message;
  }
}

// Enter key support
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    if (
      document.getElementById('weather')
      .classList.contains('active')
    ) {
      getWeather();
    } else {
      getMovies();
    }
  }
});
