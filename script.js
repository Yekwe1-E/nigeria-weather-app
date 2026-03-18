// 🔑 REPLACE THIS with your actual API key from OpenWeatherMap
const API_KEY = '18a28826b0b7bcbaee31866786fcff4a';

// ==========================================
// NIGERIA LOCATIONS DATABASE
// ==========================================
const NIGERIA_LOCATIONS = {
    "Abia": {
        capital: "Umuahia",
        cities: ["Aba", "Ohafia", "Arochukwu", "Isiala Ngwa", "Osisioma", "Ugwunagbo", "Arochukwu", "Bende"]
    },
    "Adamawa": {
        capital: "Yola",
        cities: ["Mubi", "Jimeta", "Numan", "Ganye", "Hong", "Michika", "Gombi", "Song"]
    },
    "Akwa Ibom": {
        capital: "Uyo",
        cities: ["Eket", "Ikot Ekpene", "Oron", "Abak", "Ikot Abasi", "Etinan", "Ikot Osurua", "Oruk Anam"]
    },
    "Anambra": {
        capital: "Awka",
        cities: ["Onitsha", "Nnewi", "Ekwulobia", "Agulu", "Ihiala", "Ogbaru", "Ajalli", "Atani"]
    },
    "Bauchi": {
        capital: "Bauchi",
        cities: ["Azare", "Jama'are", "Misau", "Katagum", "Ningi", "Tafawa Balewa", "Dass", "Gamawa"]
    },
    "Bayelsa": {
        capital: "Yenagoa",
        cities: ["Brass", "Ogbia", "Sagbama", "Ekeremor", "Southern Ijaw", "Nembe", "Kaiama", "Amassoma"]
    },
    "Benue": {
        capital: "Makurdi",
        cities: ["Gboko", "Otukpo", "Katsina-Ala", "Vandeikya", "Adikpo", "Zaki Biam", "Aliade", "Oju"]
    },
    "Borno": {
        capital: "Maiduguri",
        cities: ["Biu", "Bama", "Dikwa", "Kukawa", "Monguno", "Gwoza", "Chibok", "Damboa"]
    },
    "Cross River": {
        capital: "Calabar",
        cities: ["Ikom", "Ogoja", "Obudu", "Akamkpa", "Ugep", "Obubra", "Odukpani", "Etung"]
    },
    "Delta": {
        capital: "Asaba",
        cities: ["Warri", "Sapele", "Ughelli", "Agbor", "Oghara", "Oleh", "Ozoro", "Kwale"]
    },
    "Ebonyi": {
        capital: "Abakaliki",
        cities: ["Afikpo", "Onueke", "Ishielu", "Izzi", "Ezza", "Ohaukwu", "Abakaliki", "Ikwo"]
    },
    "Edo": {
        capital: "Benin City",
        cities: ["Auchi", "Ekpoma", "Igarra", "Uromi", "Sabongida-Ora", "Igueben", "Okpella", "Irrua"]
    },
    "Ekiti": {
        capital: "Ado-Ekiti",
        cities: ["Ikere-Ekiti", "Oye-Ekiti", "Ijero-Ekiti", "Ise-Ekiti", "Ilawe-Ekiti", "Emure-Ekiti", "Omuo", "Iyin"]
    },
    "Enugu": {
        capital: "Enugu",
        cities: ["Nsukka", "Agbani", "Udi", "Oji River", "Awgu", "Nike", "Ngwo", "Nkanu"]
    },
    "Gombe": {
        capital: "Gombe",
        cities: ["Kumo", "Billiri", "Akko", "Dukku", "Nafada", "Shongom", "Deba", "Kaltungo"]
    },
    "Imo": {
        capital: "Owerri",
        cities: ["Orlu", "Okigwe", "Oguta", "Mbaise", "Mgbidi", "Nkwerre", "Isu", "Orsu"]
    },
    "Jigawa": {
        capital: "Dutse",
        cities: ["Hadejia", "Gumel", "Birnin Kudu", "Kazaure", "Ringim", "Babura", "Malam Madori", "Gwaram"]
    },
    "Kaduna": {
        capital: "Kaduna",
        cities: ["Zaria", "Kafanchan", "Saminaka", "Kagoro", "Ikara", "Soba", "Giwa", "Lere"]
    },
    "Kano": {
        capital: "Kano",
        cities: ["Bichi", "Gaya", "Rano", "Dambatta", "Wudil", "Takai", "Kibiya", "Rogo"]
    },
    "Katsina": {
        capital: "Katsina",
        cities: ["Daura", "Funtua", "Malumfashi", "Kankia", "Dutsin-Ma", "Jibia", "Mashi", "Zango"]
    },
    "Kebbi": {
        capital: "Birnin Kebbi",
        cities: ["Argungu", "Yauri", "Zuru", "Jega", "Koko", "Bagudo", "Sakaba", "Wasagu"]
    },
    "Kogi": {
        capital: "Lokoja",
        cities: ["Okene", "Idah", "Kabba", "Ankpa", "Ajaokuta", "Dekina", "Yagba", "Igalamela"]
    },
    "Kwara": {
        capital: "Ilorin",
        cities: ["Offa", "Omu-Aran", "Lafiagi", "Jebba", "Patigi", "Share", "Kaiama", "Igbaja"]
    },
    "Lagos": {
        capital: "Ikeja",
        cities: ["Lagos Island", "Ikorodu", "Epe", "Badagry", "Apapa", "Surulere", "Yaba", "Victoria Island", "Lekki", "Ikeja", "Ojo", "Amuwo-Odofin"]
    },
    "Nasarawa": {
        capital: "Lafia",
        cities: ["Keffi", "Akwanga", "Nasarawa", "Doma", "Karu", "Wamba", "Toto", "Kokona"]
    },
    "Niger": {
        capital: "Minna",
        cities: ["Bida", "Suleja", "Kontagora", "New Bussa", "Lapai", "Agaie", "Wushishi", "Rijau"]
    },
    "Ogun": {
        capital: "Abeokuta",
        cities: ["Ijebu-Ode", "Sagamu", "Ilaro", "Shagamu", "Ota", "Ago-Iwoye", "Ifo", "Ewekoro"]
    },
    "Ondo": {
        capital: "Akure",
        cities: ["Ondo City", "Owo", "Ikare", "Okitipupa", "Ile-Oluji", "Idanre", "Ese-Odo", "Irele"]
    },
    "Osun": {
        capital: "Oshogbo",
        cities: ["Ile-Ife", "Ilesa", "Ede", "Ikire", "Iwo", "Ejigbo", "Gbongan", "Ifetedo"]
    },
    "Oyo": {
        capital: "Ibadan",
        cities: ["Ogbomoso", "Iseyin", "Kisi", "Saki", "Eruwa", "Lanlate", "Igbo-Ora", "Tede"]
    },
    "Plateau": {
        capital: "Jos",
        cities: ["Bukuru", "Vom", "Pankshin", "Shendam", "Langtang", "Bassa", "Mangu", "Wase"]
    },
    "Rivers": {
        capital: "Port Harcourt",
        cities: ["Bonny", "Okrika", "Eleme", "Obio-Akpor", "Oyigbo", "Ahoada", "Bori", "Degema"]
    },
    "Sokoto": {
        capital: "Sokoto",
        cities: ["Tambuwal", "Gwadabawa", "Wurno", "Rabah", "Isa", "Goronyo", "Sabon Birni", "Kware"]
    },
    "Taraba": {
        capital: "Jalingo",
        cities: ["Wukari", "Bali", "Gembu", "Takum", "Zing", "Ibi", "Sardauna", "Gashaka"]
    },
    "Yobe": {
        capital: "Damaturu",
        cities: ["Potiskum", "Gashua", "Nguru", "Buni Yadi", "Geidam", "Yunusari", "Jakusko", "Gulani"]
    },
    "Zamfara": {
        capital: "Gusau",
        cities: ["Kaura Namoda", "Talata Mafara", "Anka", "Bakura", "Maru", "Shinkafi", "Bungudu", "Gummi"]
    },
    "FCT": {
        capital: "Abuja",
        cities: ["Gwagwalada", "Kuje", "Bwari", "Abaji", "Karshi", "Lugbe", "Kubwa", "Nyanya"]
    }
};

// Flatten all locations for search
function getAllNigerianLocations() {
    let locations = [];
    
    for (const [state, data] of Object.entries(NIGERIA_LOCATIONS)) {
        // Add state capital
        locations.push({
            name: data.capital,
            state: state,
            type: 'capital',
            fullName: `${data.capital}, ${state}`
        });
        
        // Add cities
        data.cities.forEach(city => {
            locations.push({
                name: city,
                state: state,
                type: 'city',
                fullName: `${city}, ${state}`
            });
        });
    }
    
    return locations;
}

const ALL_LOCATIONS = getAllNigerianLocations();

// ==========================================
// STATE MANAGEMENT
// ==========================================
function setAppState(state) {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    const weatherCard = document.getElementById('weatherCard');
    const forecastSection = document.getElementById('forecastSection');
    const emptyState = document.getElementById('emptyState');
    const offlineState = document.getElementById('offlineState');
    
    // Hide all states first
    loading.classList.add('hidden');
    error.style.display = 'none';
    weatherCard.classList.add('hidden');
    forecastSection.classList.add('hidden');
    emptyState.classList.add('hidden');
    offlineState.classList.add('hidden');
    
    // Show requested state
    switch(state) {
        case 'loading':
            loading.classList.remove('hidden');
            break;
        case 'error':
            error.style.display = 'block';
            break;
        case 'success':
            weatherCard.classList.remove('hidden');
            forecastSection.classList.remove('hidden');
            break;
        case 'empty':
            emptyState.classList.remove('hidden');
            break;
        case 'offline':
            offlineState.classList.remove('hidden');
            break;
    }
}

// ==========================================
// DROPDOWN FUNCTIONS
// ==========================================
function showDropdown() {
    const dropdown = document.getElementById('locationDropdown');
    const stats = document.getElementById('dropdownStats');
    
    // Show stats
    stats.innerHTML = `📍 ${ALL_LOCATIONS.length} locations available • Start typing to filter`;
    
    renderDropdownList(ALL_LOCATIONS);
    dropdown.classList.remove('hidden');
}

function hideDropdown() {
    document.getElementById('locationDropdown').classList.add('hidden');
}

function filterLocations(searchTerm) {
    const dropdown = document.getElementById('locationDropdown');
    const stats = document.getElementById('dropdownStats');
    
    if (!searchTerm) {
        stats.innerHTML = `📍 ${ALL_LOCATIONS.length} locations available • Start typing to filter`;
        renderDropdownList(ALL_LOCATIONS);
        dropdown.classList.remove('hidden');
        return;
    }
    
    searchTerm = searchTerm.toLowerCase();
    
    const filtered = ALL_LOCATIONS.filter(loc => 
        loc.name.toLowerCase().includes(searchTerm) || 
        loc.state.toLowerCase().includes(searchTerm)
    );
    
    stats.innerHTML = `🔍 ${filtered.length} location${filtered.length !== 1 ? 's' : ''} found`;
    
    if (filtered.length > 0) {
        renderDropdownList(filtered, searchTerm);
        dropdown.classList.remove('hidden');
    } else {
        document.getElementById('dropdownList').innerHTML = 
            '<div class="location-item">❌ No locations found. Try another search.</div>';
        dropdown.classList.remove('hidden');
    }
}

function renderDropdownList(locations, highlightTerm = '') {
    const list = document.getElementById('dropdownList');
    
    // Group by state
    const grouped = {};
    locations.forEach(loc => {
        if (!grouped[loc.state]) grouped[loc.state] = [];
        grouped[loc.state].push(loc);
    });
    
    let html = '';
    
    // Sort states alphabetically
    const sortedStates = Object.keys(grouped).sort();
    
    sortedStates.forEach(state => {
        // Sort: capitals first, then cities alphabetically
        const sortedLocs = grouped[state].sort((a, b) => {
            if (a.type === 'capital' && b.type !== 'capital') return -1;
            if (b.type === 'capital' && a.type !== 'capital') return 1;
            return a.name.localeCompare(b.name);
        });
        
        sortedLocs.forEach(loc => {
            let displayName = loc.name;
            
            // Highlight matching text
            if (highlightTerm) {
                const regex = new RegExp(`(${highlightTerm})`, 'gi');
                displayName = loc.name.replace(regex, '<span class="highlight">$1</span>');
            }
            
            html += `
                <div class="location-item" onclick="selectLocation('${loc.name}', '${loc.state}')">
                    <div>
                        <span class="city-name">${displayName}</span>
                        <span class="type-badge ${loc.type}">${loc.type}</span>
                    </div>
                    <span class="state-name">${loc.state}</span>
                </div>
            `;
        });
    });
    
    list.innerHTML = html || '<div class="location-item">No locations found</div>';
}

function selectLocation(cityName, stateName) {
    document.getElementById('cityInput').value = cityName;
    hideDropdown();
    
    // Add state badge info
    document.getElementById('stateBadge').textContent = `📍 ${stateName} State`;
    
    getWeather();
}

function quickSearch(city) {
    document.getElementById('cityInput').value = city;
    
    // Find state for badge
    const location = ALL_LOCATIONS.find(loc => loc.name === city);
    if (location) {
        document.getElementById('stateBadge').textContent = `📍 ${location.state} State`;
    }
    
    getWeather();
}

// ==========================================
// WEATHER FUNCTIONS
// ==========================================
async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    if (!navigator.onLine) {
        setAppState('offline');
        return;
    }
    
    setAppState('loading');
    document.getElementById('loadingText').textContent = `Fetching weather for ${city}...`;
    
    try {
        const currentResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city},NG&appid=${API_KEY}&units=metric`
        );
        
        if (!currentResponse.ok) throw new Error('City not found');
        
        const currentData = await currentResponse.json();
        
        const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city},NG&appid=${API_KEY}&units=metric`
        );
        
        const forecastData = await forecastResponse.json();
        
        displayWeather(currentData);
        displayForecast(forecastData);
        setAppState('success');
        
    } catch (error) {
        setAppState('error');
        showError(`"${city}" not found. Please select from the dropdown or check spelling.`);
    }
}

function displayWeather(data) {
    const cityName = document.getElementById('cityName');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const humidity = document.getElementById('humidity');
    const windSpeed = document.getElementById('windSpeed');
    const feelsLike = document.getElementById('feelsLike');
    const weatherIcon = document.getElementById('weatherIcon');
    
    const pressure = document.getElementById('pressure');
    const visibility = document.getElementById('visibility');
    const cloudiness = document.getElementById('cloudiness');
    const sunrise = document.getElementById('sunrise');
    const sunset = document.getElementById('sunset');
    
    // Update basic info
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;
    
    // Update details
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    cloudiness.textContent = `${data.clouds.all}%`;
    
    // Convert sunrise/sunset
    const sunriseTime = new Date(data.sys.sunrise * 1000);
    const sunsetTime = new Date(data.sys.sunset * 1000);
    
    sunrise.textContent = sunriseTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    sunset.textContent = sunsetTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Update icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    
    // Update background
    updateBackground(data.weather[0].main, iconCode, data.main.temp);
    
    // Save city
    saveCity(data.name);
}

function updateBackground(condition, iconCode, temp) {
    const body = document.body;
    const cond = condition.toLowerCase();
    const isNight = iconCode.endsWith('n');
    
    // Remove all classes
    body.classList.remove('sunny', 'cloudy', 'rainy', 'snowy', 'thunderstorm', 
        'clear-night', 'foggy', 'hot', 'cold');
    
    // Apply weather-based background
    if (isNight && (cond.includes('clear') || cond.includes('few clouds'))) {
        body.classList.add('clear-night');
    } else if (cond.includes('thunderstorm')) {
        body.classList.add('thunderstorm');
    } else if (cond.includes('snow') || cond.includes('sleet')) {
        body.classList.add('snowy');
    } else if (cond.includes('rain') || cond.includes('drizzle')) {
        body.classList.add('rainy');
    } else if (cond.includes('mist') || cond.includes('fog') || cond.includes('haze')) {
        body.classList.add('foggy');
    } else if (cond.includes('clear') || cond.includes('sun')) {
        body.classList.add('sunny');
    } else if (cond.includes('cloud')) {
        body.classList.add('cloudy');
    } else {
        body.classList.add(isNight ? 'clear-night' : 'sunny');
    }
    
    // Temperature extremes
    if (temp > 35) body.classList.add('hot');
    if (temp < 0) body.classList.add('cold');
}

function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    const forecastSection = document.getElementById('forecastSection');
    
    forecastContainer.innerHTML = '';
    
    const dailyForecasts = [];
    const seenDates = new Set();
    
    for (const item of data.list) {
        const date = new Date(item.dt * 1000);
        const dateString = date.toDateString();
        
        if (!seenDates.has(dateString)) {
            seenDates.add(dateString);
            dailyForecasts.push(item);
        }
        if (dailyForecasts.length >= 5) break;
    }
    
    dailyForecasts.forEach((forecast, index) => {
        const date = new Date(forecast.dt * 1000);
        
        let dayName;
        if (index === 0) dayName = 'Today';
        else if (index === 1) dayName = 'Tomorrow';
        else dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        const forecastItem = document.createElement('div');
        forecastItem.className = 'forecast-item';
        
        forecastItem.innerHTML = `
            <div class="day-name">${dayName}</div>
            <img src="https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png" 
                 alt="${forecast.weather[0].description}">
            <div class="temp-high">${Math.round(forecast.main.temp_max)}°</div>
            <div class="temp-low">${Math.round(forecast.main.temp_min)}°</div>
            <div class="condition">${forecast.weather[0].main}</div>
        `;
        
        forecastContainer.appendChild(forecastItem);
    });
    
    forecastSection.classList.remove('hidden');
}

// ==========================================
// GEOLOCATION
// ==========================================
function getLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }
    
    document.getElementById('loadingText').textContent = 'Detecting your location...';
    setAppState('loading');
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            try {
                document.getElementById('loadingText').textContent = 'Fetching weather data...';
                
                const currentResponse = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
                );
                
                if (!currentResponse.ok) throw new Error('Weather data not found');
                
                const currentData = await currentResponse.json();
                
                const forecastResponse = await fetch(
                    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
                );
                
                const forecastData = await forecastResponse.json();
                
                document.getElementById('cityInput').value = currentData.name;
                document.getElementById('stateBadge').textContent = '📍 Current Location';
                
                displayWeather(currentData);
                displayForecast(forecastData);
                setAppState('success');
                
            } catch (error) {
                setAppState('error');
                showError('Could not fetch weather for your location');
            }
        },
        (error) => {
            setAppState('empty');
            let errorMessage = 'Unable to retrieve your location';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Location access denied. Please enable location permissions.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Location information unavailable';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Location request timed out';
                    break;
            }
            showError(errorMessage);
        }
    );
}

function checkConnection() {
    if (navigator.onLine) {
        setAppState('empty');
    } else {
        setAppState('offline');
    }
}

// ==========================================
// SAVED CITIES
// ==========================================
function saveCity(cityName) {
    let savedCities = JSON.parse(localStorage.getItem('weatherCities')) || [];
    
    savedCities = savedCities.filter(c => c.toLowerCase() !== cityName.toLowerCase());
    savedCities.unshift(cityName);
    savedCities = savedCities.slice(0, 5);
    
    localStorage.setItem('weatherCities', JSON.stringify(savedCities));
    displaySavedCities();
}

function displaySavedCities() {
    const savedCities = JSON.parse(localStorage.getItem('weatherCities')) || [];
    const container = document.getElementById('savedList');
    const section = document.getElementById('savedCities');
    
    if (savedCities.length === 0) {
        section.classList.add('hidden');
        return;
    }
    
    container.innerHTML = savedCities.map(city => `
        <span class="saved-city" onclick="quickSearch('${city}')">${city}</span>
    `).join('');
    
    section.classList.remove('hidden');
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================
function showError(message) {
    const errorElement = document.getElementById('error');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 5000);
}

// Event listeners
document.getElementById('cityInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        getWeather();
    }
});

document.addEventListener('click', function(e) {
    const container = document.querySelector('.search-container');
    if (!container.contains(e.target)) {
        hideDropdown();
    }
});

// Initialize
window.addEventListener('load', () => {
    displaySavedCities();
    setAppState('empty');
});

// Network status
window.addEventListener('online', () => {
    showError('✅ Back online!');
    setTimeout(() => setAppState('empty'), 2000);
});

window.addEventListener('offline', () => {
    setAppState('offline');
});