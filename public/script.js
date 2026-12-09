console.log("script.js chargé");

const musicContainer = document.getElementById("music-container");

async function getTopMusic() {
    try {
        const response = await fetch("/api/top");

        if (!response.ok) {
            throw new Error("Réponse HTTP : " + response.status);
        }

        const data = await response.json();
        const songs = data.feed?.results;

        if (!Array.isArray(songs)) {
            throw new Error("Structure JSON inattendue");
        }

        displayMusic(songs);

    } catch (error) {
        console.error("Erreur :", error);
        musicContainer.innerHTML =
            `<p class="loading-message">Erreur de chargement des musiques : ${error.message}</p>`;
    }
}

function displayMusic(songs) {
    musicContainer.innerHTML = "";

    songs.forEach((song, index) => {
        const card = document.createElement("article");
        card.className = "music-card";

        card.innerHTML = `
            <img src="${song.artworkUrl100.replace('100x100', '600x600')}" alt="${song.name}">

            <div class="card-content">
                <p class="rank">#${index + 1} TOP MUSIC</p>
                <h3 class="song-title">${song.name}</h3>
                <p class="artist">${song.artistName}</p>
                <p class="album">
                    Genre : ${song.genres?.[0]?.name || "Non disponible"}
                </p>
                <a href="${song.url}" target="_blank"
                   rel="noopener noreferrer" class="song-link">
                    Écouter sur Apple Music
                </a>
            </div>
        `;

        musicContainer.appendChild(card);
    });
}

getTopMusic();