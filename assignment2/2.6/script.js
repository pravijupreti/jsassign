let movies = [];

function displayMessage(message, className = 'message') {
    const outputDiv = document.getElementById('output');
    const p = document.createElement('div');
    p.className = className;
    p.textContent = message;
    outputDiv.appendChild(p);
    
    outputDiv.scrollTop = outputDiv.scrollHeight;
    
    console.log(message);
}

function clearOutput() {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = '';
}

function resetProgram() {
    movies = [];
    clearOutput();
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `
        <div class="welcome-message">
            <h2>Welcome to Movie Rating Tracker!</h2>
            <p>Click "Start Rating Movies" to begin adding your favorite movies and ratings.</p>
            <p>Rate movies on a scale of 1 to 5 stars.</p>
        </div>
    `;
}

function getStarRating(rating) {
    const stars = '⭐'.repeat(Math.floor(rating));
    const halfStar = rating % 1 >= 0.5 ? '⭐' : '';
    return stars + halfStar;
}

function displayMovies() {
    const outputDiv = document.getElementById('output');
    
    const sortedSection = document.createElement('div');
    sortedSection.innerHTML = '<h2 class="section-title">🎯 Your Rated Movies (Sorted by Rating)</h2>';
    outputDiv.appendChild(sortedSection);

    const movieList = document.createElement('div');
    movieList.className = 'movie-list';

    movies.forEach((movie, index) => {
        const movieItem = document.createElement('div');
        movieItem.className = `movie-item ${index === 0 ? 'highest-rated' : ''}`;
        
        if (index === 0) {
            const badge = document.createElement('div');
            badge.className = 'highest-rated-badge';
            badge.textContent = 'HIGHEST RATED';
            movieItem.appendChild(badge);
        }

        movieItem.innerHTML = `
            <div class="rank">#${index + 1}</div>
            <div class="movie-info">
                <div class="movie-title">${movie.title}</div>
                <div class="movie-rating">
                    Rating: ${movie.rating}/5 
                    <span class="stars">${getStarRating(movie.rating)}</span>
                </div>
            </div>
        `;
        
        movieList.appendChild(movieItem);
    });

    outputDiv.appendChild(movieList);

    if (movies.length > 0) {
        const highestRated = movies[0];
        const highlightBox = document.createElement('div');
        highlightBox.className = 'highlight-box';
        highlightBox.innerHTML = `
            <div class="highlight-title">🏆 Highest Rated Movie</div>
            <div style="font-size: 1.8rem; font-weight: bold; margin: 10px 0;">${highestRated.title}</div>
            <div class="highlight-rating">
                Rating: ${highestRated.rating}/5 ${getStarRating(highestRated.rating)}
            </div>
        `;
        outputDiv.appendChild(highlightBox);
    }
}

async function startMovieRating() {
    clearOutput();
    movies = [];
    
    displayMessage('🎬 Starting Movie Rating Tracker...', 'message info');
    displayMessage('You will be prompted to enter movie titles and ratings.', 'message info');

    try {
        let numberOfMovies;
        while (true) {
            const input = prompt('How many movies would you like to rate?');
            
            if (input === null) {
                displayMessage('❌ Program cancelled by user.', 'message error');
                return;
            }
            
            numberOfMovies = parseInt(input);
            
            if (!isNaN(numberOfMovies) && numberOfMovies > 0 && numberOfMovies <= 20) {
                break;
            } else {
                displayMessage(`❌ Please enter a valid number between 1 and 20.`, 'message error');
            }
        }

        displayMessage(`✅ You will rate ${numberOfMovies} movie(s).`, 'message success');

        for (let i = 0; i < numberOfMovies; i++) {
            let title, rating;

            while (true) {
                title = prompt(`Enter title for Movie ${i + 1}:`);
                
                if (title === null) {
                    displayMessage('❌ Program cancelled by user.', 'message error');
                    return;
                }
                
                title = title.trim();
                
                if (title.length > 0) {
                    break;
                } else {
                    displayMessage('❌ Please enter a valid movie title.', 'message error');
                }
            }

            while (true) {
                rating = prompt(`Enter rating for "${title}" (1-5):`);
                
                if (rating === null) {
                    displayMessage('❌ Program cancelled by user.', 'message error');
                    return;
                }
                
                rating = parseFloat(rating);
                
                if (!isNaN(rating) && rating >= 1 && rating <= 5) {
                    break;
                } else {
                    displayMessage('❌ Please enter a valid rating between 1 and 5.', 'message error');
                }
            }

            const movie = {
                title: title,
                rating: rating
            };
            
            movies.push(movie);
            displayMessage(`✅ Added: "${title}" - Rating: ${rating}/5 ${getStarRating(rating)}`, 'message success');
        }

        displayMessage('📊 Sorting movies by rating...', 'message info');
        movies.sort((a, b) => b.rating - a.rating);

        displayMovies();

        displayMessage('🎉 Movie rating session completed!', 'message success');

    } catch (error) {
        displayMessage(`💥 An error occurred: ${error.message}`, 'message error');
    }
}

function showSampleData() {
    clearOutput();
    movies = [
        { title: "The Shawshank Redemption", rating: 4.8 },
        { title: "The Godfather", rating: 4.9 },
        { title: "The Dark Knight", rating: 4.7 },
        { title: "Pulp Fiction", rating: 4.6 },
        { title: "Forrest Gump", rating: 4.5 }
    ];
    
    displayMessage('🎭 Loading sample movie data...', 'message info');
    displayMessage('Displaying sample movie ratings for demonstration.', 'message info');
    
    movies.sort((a, b) => b.rating - a.rating);
    
    displayMovies();
    displayMessage('💡 This is sample data. Click "Start Rating Movies" to enter your own!', 'message info');
}

displayMessage('👋 Welcome to Movie Rating Tracker! Click "Start Rating Movies" to begin.', 'message info');