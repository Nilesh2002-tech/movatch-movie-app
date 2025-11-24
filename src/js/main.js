// Global variables
let currentMovie = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Setup forms
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Check if user is logged in
    if (userDB.isLoggedIn()) {
        // User is already logged in, show ONLY homepage
        showHomepageOnly();
    } else {
        // Show login for users
        showLogin();
    }
});

// Show login page (main entry point)
function showLogin() {
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('movieDetailPage').style.display = 'none';
}

// Show signup page (separate entry point)
function showSignup() {
    document.getElementById('signupPage').style.display = 'flex';
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('movieDetailPage').style.display = 'none';
}

// Handle signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }
    
    try {
        const user = userDB.registerUser({ name, email, password });
        
        // Clear form
        document.getElementById('signupForm').reset();
        
        // Auto-login the user after successful signup
        const loggedInUser = userDB.loginUser(email, password);
        
        alert(`Welcome to Movatch, ${user.name}! Your account has been created.`);
        
        // Show ONLY homepage
        showHomepageOnly();
        
    } catch (error) {
        alert(error.message);
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const user = userDB.loginUser(email, password);
        
        // Clear form
        document.getElementById('loginForm').reset();
        
        // Show ONLY homepage - hide everything else
        showHomepageOnly();
        
    } catch (error) {
        alert(error.message);
    }
}

// Show only homepage after login
function showHomepageOnly() {
    // Hide ALL pages first
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('movieDetailPage').style.display = 'none';
    
    // Show ONLY dashboard
    document.getElementById('dashboardPage').style.display = 'block';
    
    // Update welcome message
    const user = userDB.getCurrentUser();
    if (user) {
        document.querySelector('.welcome-section h2').textContent = `Welcome to Movatch, ${user.name}!`;
    }
    
    // Load movies
    loadMovies();
}



// Show dashboard page (for navigation within app)
function showDashboard() {
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    
    // Only show dashboard, hide movie detail
    document.getElementById('movieDetailPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
    
    // Update welcome message with user name
    const user = userDB.getCurrentUser();
    if (user) {
        document.querySelector('.welcome-section h2').textContent = `Welcome back, ${user.name}!`;
    }
    
    // Load movies
    loadMovies();
}

// Show movie detail page
function showMovieDetail(movieId) {
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    
    // Find movie in all categories
    let movie = null;
    for (const category in movieData) {
        movie = movieData[category].find(m => m.id === movieId);
        if (movie) break;
    }
    
    if (!movie) return;
    
    currentMovie = movie;
    
    // Update movie detail page
    document.getElementById('detailPoster').src = movie.poster;
    document.getElementById('detailTitle').textContent = movie.title;
    document.getElementById('detailYear').textContent = movie.year;
    document.getElementById('detailDuration').textContent = movie.duration;
    document.getElementById('detailGenre').textContent = movie.genre;
    document.getElementById('detailDescription').textContent = movie.description;
    document.getElementById('detailRating').textContent = `${movie.rating}/5.0`;
    
    // Update stars
    const starsContainer = document.getElementById('detailStars');
    starsContainer.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        star.className = i <= Math.floor(movie.rating) ? 'fas fa-star star' : 'fas fa-star star empty';
        starsContainer.appendChild(star);
    }
    
    // Update cast
    const castContainer = document.getElementById('detailCast');
    castContainer.innerHTML = '';
    movie.cast.forEach(actor => {
        const castMember = document.createElement('span');
        castMember.className = 'cast-member';
        castMember.textContent = actor;
        castContainer.appendChild(castMember);
    });
    
    // Show movie detail page only
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('movieDetailPage').style.display = 'block';
    
    // Update favorite button state
    updateFavoriteButton();
}



// Profile dropdown toggle
function toggleProfile() {
    const profileMenu = document.getElementById('profileMenu');
    profileMenu.classList.toggle('active');
    
    // Update profile info
    const user = userDB.getCurrentUser();
    if (user) {
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileEmail').textContent = user.email;
    }
}

// Close profile dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profileDropdown = document.querySelector('.profile-dropdown');
    const profileMenu = document.getElementById('profileMenu');
    
    if (profileDropdown && !profileDropdown.contains(event.target)) {
        profileMenu.classList.remove('active');
    }
});

// Show profile settings
function showProfile() {
    alert('Profile settings coming soon!');
    document.getElementById('profileMenu').classList.remove('active');
}

// Show settings
function showSettings() {
    alert('Settings coming soon!');
    document.getElementById('profileMenu').classList.remove('active');
}

// Logout - goes to LOGIN page
function logout() {
    userDB.logout();
    // Hide all pages
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('movieDetailPage').style.display = 'none';
    document.getElementById('signupPage').style.display = 'none';
    // Show LOGIN page specifically
    document.getElementById('loginPage').style.display = 'flex';
}

// Go to signup from login page
function goToSignup() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('signupPage').style.display = 'flex';
}

// Go to login from signup page
function goToLogin() {
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
}

// Load movies into categories
function loadMovies() {
    // Load featured movies first (mix of popular movies)
    loadFeaturedMovies();
    
    // Load category movies
    Object.keys(movieData).forEach(category => {
        const container = document.getElementById(`${category}-movies`);
        if (!container) return;
        
        container.innerHTML = '';
        
        movieData[category].forEach(movie => {
            const movieCard = createMovieCard(movie);
            container.appendChild(movieCard);
        });
    });
}

// Load featured movies on homepage
function loadFeaturedMovies() {
    const featuredContainer = document.getElementById('featured-movies');
    const featuredTitle = document.querySelector('.featured-section h3');
    if (!featuredContainer) return;
    
    // Reset to default featured movies
    featuredTitle.textContent = 'Featured Movies';
    
    // Select featured movies from different categories
    const featuredMovies = [
        movieData.adventure[0], // Spider-Man
        movieData.thriller[0],  // Inception
        movieData.scientific[0], // Interstellar
        movieData.horror[0],    // The Conjuring
        movieData.anime[0],     // Spirited Away
        movieData['real-story'][0] // Social Network
    ];
    
    featuredContainer.innerHTML = '';
    
    featuredMovies.forEach(movie => {
        const featuredCard = createFeaturedCard(movie);
        featuredContainer.appendChild(featuredCard);
    });
}

// Create featured movie card
function createFeaturedCard(movie) {
    const card = document.createElement('div');
    card.className = 'featured-card';
    card.onclick = () => showMovieDetail(movie.id);
    
    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="featured-card-info">
            <div class="featured-card-title">${movie.title}</div>
            <div class="featured-card-meta">
                <span class="featured-card-year">${movie.year}</span>
                <span class="featured-card-rating">⭐ ${movie.rating}/5</span>
            </div>
            <div class="featured-card-description">${movie.description}</div>
        </div>
    `;
    
    return card;
}

// Create movie card element
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.onclick = () => showMovieDetail(movie.id);
    
    card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-card-overlay">
            <div class="movie-card-title">${movie.title}</div>
            <div class="movie-card-rating">⭐ ${movie.rating}/5</div>
        </div>
    `;
    
    return card;
}

// Go back to dashboard
function goBack() {
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    
    document.getElementById('movieDetailPage').style.display = 'none';
    document.getElementById('dashboardPage').style.display = 'block';
}

// Go to homepage (same as dashboard)
function goToHomepage() {
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    showDashboard();
    updateActiveNavLink('Home');
}

// Show all movies
function showAllMovies() {
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    showDashboard();
    // Scroll to categories section
    setTimeout(() => {
        document.querySelector('.categories-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
    updateActiveNavLink('Movies');
}

// Show user's favorite movies
function showFavorites() {
    if (!userDB.isLoggedIn()) return;
    
    // Ensure auth pages stay hidden
    keepAuthPagesHidden();
    
    const user = userDB.getCurrentUser();
    const favoriteMovies = [];
    
    // Find all favorite movies
    user.favorites.forEach(movieId => {
        for (const category in movieData) {
            const movie = movieData[category].find(m => m.id === movieId);
            if (movie) {
                favoriteMovies.push(movie);
                break;
            }
        }
    });
    
    // Update featured section to show favorites
    const featuredContainer = document.getElementById('featured-movies');
    const featuredTitle = document.querySelector('.featured-section h3');
    
    if (favoriteMovies.length > 0) {
        featuredTitle.textContent = 'My Favorite Movies';
        featuredContainer.innerHTML = '';
        
        favoriteMovies.forEach(movie => {
            const featuredCard = createFeaturedCard(movie);
            featuredContainer.appendChild(featuredCard);
        });
    } else {
        featuredTitle.textContent = 'My Favorite Movies';
        featuredContainer.innerHTML = '<p style="color: #b3b3b3; text-align: center; padding: 40px;">No favorite movies yet. Add some movies to your list!</p>';
    }
    
    showDashboard();
    updateActiveNavLink('My List');
}

// Keep auth pages permanently hidden after login
function keepAuthPagesHidden() {
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'none';
}

// Update active navigation link
function updateActiveNavLink(activeLink) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.textContent.trim() === activeLink) {
            link.classList.add('active');
        }
    });
}

// Play movie
function playMovie(movieId) {
    if (movieId) {
        // Find and set current movie
        for (const category in movieData) {
            const movie = movieData[category].find(m => m.id === movieId);
            if (movie) {
                currentMovie = movie;
                break;
            }
        }
    }
    
    if (currentMovie) {
        // Create a simple video player modal
        showVideoPlayer(currentMovie);
    }
}

// Download movie
function downloadMovie() {
    if (currentMovie) {
        // Simulate download with progress
        showDownloadProgress(currentMovie);
    }
}

// Show legal streaming options instead of playing copyrighted content
function showVideoPlayer(movie) {
    showMovieInfo();
}

// Watch movie trailer
function watchTrailer() {
    if (!currentMovie) return;
    
    const trailerLinks = getTrailerLinks(currentMovie.id);
    
    const trailerHTML = `
        <div class="video-player-overlay" onclick="closeVideoPlayer()">
            <div class="video-player" onclick="event.stopPropagation()">
                <div class="video-header">
                    <h3>🎬 ${currentMovie.title} - Official Trailer</h3>
                    <button onclick="closeVideoPlayer()" class="close-btn">×</button>
                </div>
                <div class="video-content">
                    <div class="video-main">
                        <iframe 
                            src="${trailerLinks.primary}" 
                            frameborder="0" 
                            allowfullscreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            class="movie-iframe">
                        </iframe>
                    </div>
                </div>
                <div class="video-controls">
                    <button class="control-btn" onclick="showMovieInfo()"><i class="fas fa-play"></i> Where to Watch Full Movie</button>
                    <button class="control-btn" onclick="closeVideoPlayer()"><i class="fas fa-times"></i> Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', trailerHTML);
}

// Show legal streaming options
function getMovieWatchLinks(movieId) {
    // This shows where users can legally watch movies
    const legalOptions = {
        'spiderman': {
            netflix: 'https://www.netflix.com/search?q=spider-man',
            amazon: 'https://www.amazon.com/gp/video/search?phrase=spider-man',
            disney: 'https://www.disneyplus.com/search?q=spider-man',
            youtube: 'https://www.youtube.com/results?search_query=spider-man+rent'
        },
        'inception': {
            netflix: 'https://www.netflix.com/search?q=inception',
            amazon: 'https://www.amazon.com/gp/video/search?phrase=inception',
            hbo: 'https://www.hbomax.com/search?q=inception',
            youtube: 'https://www.youtube.com/results?search_query=inception+rent'
        }
    };
    
    return legalOptions[movieId] || {
        netflix: 'https://www.netflix.com',
        amazon: 'https://www.amazon.com/gp/video',
        hulu: 'https://www.hulu.com',
        youtube: 'https://www.youtube.com/movies'
    };
}

// Show movie info instead of playing
function showMovieInfo() {
    if (!currentMovie) return;
    
    const streamingOptions = getMovieWatchLinks(currentMovie.id);
    
    const infoHTML = `
        <div class="video-player-overlay" onclick="closeVideoPlayer()">
            <div class="video-player" onclick="event.stopPropagation()">
                <div class="video-header">
                    <h3>📺 Where to Watch: ${currentMovie.title}</h3>
                    <button onclick="closeVideoPlayer()" class="close-btn">×</button>
                </div>
                <div class="video-content">
                    <div class="streaming-options">
                        <h4>Legal Streaming Options:</h4>
                        <div class="platform-buttons">
                            <button onclick="window.open('${streamingOptions.netflix}', '_blank')" class="platform-btn netflix">
                                <i class="fas fa-play"></i> Netflix
                            </button>
                            <button onclick="window.open('${streamingOptions.amazon}', '_blank')" class="platform-btn amazon">
                                <i class="fas fa-play"></i> Amazon Prime
                            </button>
                            <button onclick="window.open('${streamingOptions.youtube}', '_blank')" class="platform-btn youtube">
                                <i class="fas fa-play"></i> YouTube Movies
                            </button>
                            <button onclick="window.open('${streamingOptions.hulu || 'https://www.hulu.com'}', '_blank')" class="platform-btn hulu">
                                <i class="fas fa-play"></i> Hulu
                            </button>
                        </div>
                        <p class="legal-note">🎬 Support creators by watching movies through official platforms</p>
                    </div>
                </div>
                <div class="video-controls">
                    <button class="control-btn" onclick="closeVideoPlayer()"><i class="fas fa-times"></i> Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', infoHTML);
}

// Change video source for quality options
function changeVideoSource(newSrc) {
    const iframe = document.querySelector('.movie-iframe');
    if (iframe) {
        iframe.src = newSrc;
    }
    
    // Update active quality button
    document.querySelectorAll('.quality-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Toggle fullscreen
function toggleFullscreen() {
    const iframe = document.querySelector('.movie-iframe');
    if (iframe) {
        if (iframe.requestFullscreen) {
            iframe.requestFullscreen();
        } else if (iframe.webkitRequestFullscreen) {
            iframe.webkitRequestFullscreen();
        } else if (iframe.msRequestFullscreen) {
            iframe.msRequestFullscreen();
        }
    }
}

// Open movie in new tab
function openInNewTab(url) {
    window.open(url, '_blank');
}

// Close video player
function closeVideoPlayer() {
    const player = document.querySelector('.video-player-overlay');
    if (player) {
        player.remove();
    }
}

// Show download progress
function showDownloadProgress(movie) {
    const downloadHTML = `
        <div class="download-overlay" onclick="closeDownload()">
            <div class="download-modal" onclick="event.stopPropagation()">
                <div class="download-header">
                    <h3>📥 Downloading: ${movie.title}</h3>
                    <button onclick="closeDownload()" class="close-btn">×</button>
                </div>
                <div class="download-content">
                    <div class="download-info">
                        <p><strong>Movie:</strong> ${movie.title} (${movie.year})</p>
                        <p><strong>Quality:</strong> 1080p HD</p>
                        <p><strong>Size:</strong> 2.1 GB</p>
                        <p><strong>Format:</strong> MP4</p>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" id="downloadProgress"></div>
                    </div>
                    <p class="progress-text" id="progressText">Starting download...</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', downloadHTML);
    
    // Simulate download progress
    simulateDownload();
}

// Simulate download progress
function simulateDownload() {
    let progress = 0;
    const progressBar = document.getElementById('downloadProgress');
    const progressText = document.getElementById('progressText');
    
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        progressText.textContent = `Downloading... ${Math.round(progress)}%`;
        
        if (progress >= 100) {
            clearInterval(interval);
            progressText.textContent = 'Download completed! 🎉';
            setTimeout(() => {
                closeDownload();
                alert('🎉 Download completed successfully!');
            }, 2000);
        }
    }, 500);
}

// Close download modal
function closeDownload() {
    const download = document.querySelector('.download-overlay');
    if (download) {
        download.remove();
    }
}

// Watch movie trailer
function watchTrailer() {
    if (!currentMovie) return;
    
    const trailerLinks = getTrailerLinks(currentMovie.id);
    
    const trailerHTML = `
        <div class="video-player-overlay" onclick="closeVideoPlayer()">
            <div class="video-player" onclick="event.stopPropagation()">
                <div class="video-header">
                    <h3>🎬 ${currentMovie.title} - Official Trailer</h3>
                    <button onclick="closeVideoPlayer()" class="close-btn">×</button>
                </div>
                <div class="video-content">
                    <div class="video-main">
                        <iframe 
                            src="${trailerLinks.primary}" 
                            frameborder="0" 
                            allowfullscreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            class="movie-iframe">
                        </iframe>
                    </div>
                </div>
                <div class="video-controls">
                    <button class="control-btn" onclick="playMovie()"><i class="fas fa-play"></i> Watch Full Movie</button>
                    <button class="control-btn" onclick="closeVideoPlayer()"><i class="fas fa-times"></i> Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', trailerHTML);
}

// Get trailer links
function getTrailerLinks(movieId) {
    const trailerLinks = {
        'spiderman': {
            primary: 'https://www.youtube.com/embed/JfVOs4VSpmA'
        },
        'inception': {
            primary: 'https://www.youtube.com/embed/YoHD9XEInc0'
        },
        'interstellar': {
            primary: 'https://www.youtube.com/embed/zSWdZVtXT7E'
        },
        'conjuring': {
            primary: 'https://www.youtube.com/embed/k10ETZ41q5o'
        },
        'it': {
            primary: 'https://www.youtube.com/embed/FnCdOQsX5kc'
        },
        'dark-knight': {
            primary: 'https://www.youtube.com/embed/EXeTwQWrcwY'
        }
    };
    
    return trailerLinks[movieId] || {
        primary: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    };
}

// Toggle favorite
function toggleFavorite() {
    if (!currentMovie) return;
    
    const btn = document.querySelector('.btn-favorite');
    const isFavorite = userDB.isFavorite(currentMovie.id);
    
    if (isFavorite) {
        userDB.removeFromFavorites(currentMovie.id);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-heart"></i> Add to List';
        alert('❤️ Removed from your list!');
    } else {
        userDB.addToFavorites(currentMovie.id);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i> In Your List';
        alert('❤️ Added to your list!');
    }
}

// Update favorite button state
function updateFavoriteButton() {
    if (!currentMovie) return;
    
    const btn = document.querySelector('.btn-favorite');
    const isFavorite = userDB.isFavorite(currentMovie.id);
    
    if (isFavorite) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i> In Your List';
    } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-heart"></i> Add to List';
    }
}

// Search functionality (basic)
function searchMovies(query) {
    // This would implement search functionality
    console.log('Searching for:', query);
}