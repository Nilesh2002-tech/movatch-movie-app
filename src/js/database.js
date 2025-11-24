// Simple local database simulation using localStorage
class UserDatabase {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.loadCurrentUser();
    }

    // Load users from localStorage
    loadUsers() {
        const users = localStorage.getItem('movatch-users');
        return users ? JSON.parse(users) : [];
    }

    // Save users to localStorage
    saveUsers() {
        localStorage.setItem('movatch-users', JSON.stringify(this.users));
    }

    // Load current logged in user
    loadCurrentUser() {
        const user = localStorage.getItem('movatch-current-user');
        return user ? JSON.parse(user) : null;
    }

    // Save current user
    saveCurrentUser(user) {
        localStorage.setItem('movatch-current-user', JSON.stringify(user));
        this.currentUser = user;
    }

    // Clear current user (logout)
    clearCurrentUser() {
        localStorage.removeItem('movatch-current-user');
        this.currentUser = null;
    }

    // Check if email already exists
    emailExists(email) {
        return this.users.some(user => user.email === email);
    }

    // Register new user
    registerUser(userData) {
        if (this.emailExists(userData.email)) {
            throw new Error('Email already exists');
        }

        const newUser = {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            password: userData.password, // In real app, this would be hashed
            createdAt: new Date().toISOString(),
            favorites: []
        };

        this.users.push(newUser);
        this.saveUsers();
        return newUser;
    }

    // Login user
    loginUser(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Don't store password in current user session
        const sessionUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            favorites: user.favorites
        };

        this.saveCurrentUser(sessionUser);
        return sessionUser;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Logout user
    logout() {
        this.clearCurrentUser();
    }

    // Add movie to favorites
    addToFavorites(movieId) {
        if (!this.currentUser) return false;
        
        const user = this.users.find(u => u.id === this.currentUser.id);
        if (user && !user.favorites.includes(movieId)) {
            user.favorites.push(movieId);
            this.currentUser.favorites.push(movieId);
            this.saveUsers();
            this.saveCurrentUser(this.currentUser);
            return true;
        }
        return false;
    }

    // Remove movie from favorites
    removeFromFavorites(movieId) {
        if (!this.currentUser) return false;
        
        const user = this.users.find(u => u.id === this.currentUser.id);
        if (user) {
            user.favorites = user.favorites.filter(id => id !== movieId);
            this.currentUser.favorites = this.currentUser.favorites.filter(id => id !== movieId);
            this.saveUsers();
            this.saveCurrentUser(this.currentUser);
            return true;
        }
        return false;
    }

    // Check if movie is in favorites
    isFavorite(movieId) {
        return this.currentUser && this.currentUser.favorites.includes(movieId);
    }
}

// Create global database instance
const userDB = new UserDatabase();