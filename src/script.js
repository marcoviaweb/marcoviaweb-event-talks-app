const talks = {{TALKS_DATA}};

function renderTalks(talksToRender) {
    const schedule = document.getElementById('schedule');
    schedule.innerHTML = '';
    talksToRender.forEach(talk => {
        const talkElement = document.createElement('div');
        talkElement.classList.add('talk');
        if (talk.title === 'Lunch Break') {
            talkElement.classList.add('lunch-break');
        }

        let speakersHTML = '';
        if (talk.speakers && talk.speakers.length > 0) {
            speakersHTML = `
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
                        <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                    </svg>
                    ${talk.speakers.join(', ')}
                </span>
            `;
        }
        
        let categoriesHTML = '';
        if (talk.categories && talk.categories.length > 0) {
            categoriesHTML = `
                <div class="categories">
                    ${talk.categories.map(cat => `<span class="category">${cat}</span>`).join('')}
                </div>
            `;
        }

        talkElement.innerHTML = `
            <h2>${talk.title}</h2>
            <div class="talk-meta">
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clock-fill" viewBox="0 0 16 16">
                        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zM8.5 3.5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H5a.5.5 0 0 1 0-1h3V4a.5.5 0 0 1 .5-.5z"/>
                    </svg>
                    ${talk.time}
                </span>
                ${speakersHTML}
            </div>
            <p>${talk.description}</p>
            ${categoriesHTML}
        `;
        schedule.appendChild(talkElement);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderTalks(talks);

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTalks = talks.filter(talk => {
            if (talk.title === 'Lunch Break') {
                return true;
            }
            return talk.categories.some(cat => cat.toLowerCase().includes(searchTerm));
        });
        renderTalks(filteredTalks);
    });
});
