
// In questo esercizio, utilizzerai Promise.all() per creare la funzione getDashboardData(query),
// che accetta una città come input e recupera simultaneamente:

// Scrivi la funzione getDashboardData(query), che deve:
// Essere asincrona (async).
// Utilizzare Promise.all() per eseguire più richieste in parallelo.
// Restituire una Promise che risolve un oggetto contenente i dati aggregati.
// Stampare i dati in console in un messaggio ben formattato.
// Testa la funzione con la query "london"

const API_URL = 'http://localhost:3333';

async function getDashboardData(cityName) {
    try {
        const [destinationsRes, weathersRes] = await Promise.all([
            fetch(`${API_URL}/destinations?search=${cityName}`),
            fetch(`${API_URL}/weathers?search=${cityName}`)
        ]);

        const [destinations, weathers] = await Promise.all([
            destinationsRes.json(),
            weathersRes.json()
        ]);

        if (!destinations.length) throw new Error(`City "${cityName}" not found in destinations`);
        if (!weathers.length) throw new Error(`Weather for "${cityName}" not found`);

        const destination = destinations[0];
        const weather = weathers[0];

        const dashboardData = {
            city: destination.name,
            country: destination.country,
            population: destination.population,
            temperature: weather.temperature,
            weather: weather.weather_description,
            image: destination.image,
            topAttractions: destination.top_attractions
        };

        console.log('Dashboard Data');
        console.log(
            `${dashboardData.city}, ${dashboardData.country} (${dashboardData.population})\n` +
            `Weather: ${dashboardData.temperature}°C, ${dashboardData.weather}\n` +
            `Top attractions: ${dashboardData.topAttractions.join(', ')}\n` +
            `Image: ${dashboardData.image}`
        );

        return dashboardData;

    } catch (error) {
        console.error('Errore nel recupero dei dati:', error.message);
        throw error;
    }
}

// Test
getDashboardData('london')
    .then(data => console.log('Dashboard data object:', data))
    .catch(err => console.error(err.message));

