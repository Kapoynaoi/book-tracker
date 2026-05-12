// Profile Model - Handles user profile data
class ProfileModel {
    constructor() {
        this.apiUrl = 'http://localhost:3000';
    }

    async updateProfile(userId, profileData) {
        try {
            const response = await fetch(`${this.apiUrl}/users/${userId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
            
            const updatedUser = await response.json();
            localStorage.setItem('currentUser', JSON.stringify(updatedUser));
            return { success: true, user: updatedUser };
        } catch (error) {
            console.error('Update profile error:', error);
            return { success: false, message: 'Failed to update profile' };
        }
    }

    saveAvatar(userId, avatarDataUrl) {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (user) {
            user.profileImage = avatarDataUrl;
            localStorage.setItem('currentUser', JSON.stringify(user));
            
            fetch(`${this.apiUrl}/users/${userId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ profileImage: avatarDataUrl })
            }).catch(err => console.error('Avatar save error:', err));
        }
    }

    getThemePreference() {
        return localStorage.getItem('theme') || 'light';
    }

    setThemePreference(theme) {
        localStorage.setItem('theme', theme);
    }
}