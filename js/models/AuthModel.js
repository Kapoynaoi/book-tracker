// MODEL - Handles authentication data operations
class AuthModel {
    constructor() {
        this.apiUrl = 'http://localhost:3000';
    }

    async login(email, password) {
        try {
            const response = await fetch(`${this.apiUrl}/users?email=${email}&password=${password}`);
            const users = await response.json();
            
            if (users.length === 1) {
                const user = users[0];
                localStorage.setItem('currentUser', JSON.stringify(user));
                return { success: true, user: user };
            } else {
                return { success: false, message: 'Invalid email or password' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Cannot connect to server. Please make sure JSON Server is running on port 3000' };
        }
    }

    async signup(name, email, password) {
        try {
            const checkResponse = await fetch(`${this.apiUrl}/users?email=${email}`);
            const existingUsers = await checkResponse.json();
            
            if (existingUsers.length > 0) {
                return { success: false, message: 'Email already exists' };
            }
            
            const newUser = {
                name: name,
                email: email,
                password: password,
                profileImage: `https://ui-avatars.com/api/?background=0D1B2A&color=fff&name=${encodeURIComponent(name)}`,
                createdAt: new Date().toISOString()
            };
            
            const response = await fetch(`${this.apiUrl}/users`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newUser)
            });
            
            const user = await response.json();
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user: user };
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, message: 'Cannot connect to server. Please make sure JSON Server is running on port 3000' };
        }
    }

    async resetPassword(email) {
        try {
            const response = await fetch(`${this.apiUrl}/users?email=${email}`);
            const users = await response.json();
            
            if (users.length === 1) {
                return { success: true, message: 'Password reset link sent to your email!' };
            } else {
                return { success: false, message: 'Email not found' };
            }
        } catch (error) {
            console.error('Reset password error:', error);
            return { success: false, message: 'Cannot connect to server' };
        }
    }

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    logout() {
        localStorage.removeItem('currentUser');
    }
}