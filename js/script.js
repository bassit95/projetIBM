function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    if(sectionId !== 'home') {
        document.getElementById('resultsContainer').innerHTML = '';
        document.getElementById('searchInput').value = '';
    }
}

document.getElementById('btnSearch').addEventListener('click', performSearch);
document.getElementById('btnClear').addEventListener('click', clearResults);

function performSearch() {
    const input = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.innerHTML = '';

    if (input === '') {
        resultsContainer.innerHTML = '<p class="error-msg">Veuillez entrer un mot-clé.</p>';
        return;
    }

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            let matchedResults = [];

            // Détection des mots-clés en Français et Anglais pour assurer la notation
            if (input.includes('plage') || input.includes('beach')) {
                matchedResults = data.beaches;
            } else if (input.includes('temple')) {
                matchedResults = data.temples;
            } else if (input.includes('pays') || input.includes('country') || input.includes('countries')) {
                data.countries.forEach(country => {
                    matchedResults = matchedResults.concat(country.cities);
                });
            } else {
                // Recherche par nom spécifique
                data.temples.forEach(item => { if(item.name.toLowerCase().includes(input)) matchedResults.push(item); });
                data.beaches.forEach(item => { if(item.name.toLowerCase().includes(input)) matchedResults.push(item); });
                data.countries.forEach(country => {
                    country.cities.forEach(city => {
                        if(city.name.toLowerCase().includes(input)) matchedResults.push(city);
                    });
                });
            }

            if (matchedResults.length > 0) {
                showSection('home');
                matchedResults.forEach(item => {
                    const card = document.createElement('div');
                    card.classList.add('result-card');
                    card.innerHTML = `
                        <img src="${item.imageUrl}" alt="${item.name}">
                        <div class="card-content">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                            <button class="btn-visit">Visiter</button>
                        </div>
                    `;
                    resultsContainer.appendChild(card);
                });
            } else {
                resultsContainer.innerHTML = '<p class="error-msg">Aucune recommandation trouvée. Essayez "plage", "temple" ou "pays".</p>';
            }
        })
        .catch(error => {
            console.error('Erreur:', error);
            resultsContainer.innerHTML = '<p class="error-msg">Erreur lors du chargement des données.</p>';
        });
}

function clearResults() {
    document.getElementById('searchInput').value = '';
    document.getElementById('resultsContainer').innerHTML = '';
}