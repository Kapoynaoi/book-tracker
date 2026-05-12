class AuthController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    async handleLogin(email, password) {
        if (!email || !password) {
            this.view.showError('Please fill in all fields', 'login');
            return;
        }
        
        const result = await this.model.login(email, password);
        
        if (result.success) {
            this.view.showSuccess('Login successful! Redirecting...', 'login');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            this.view.showError(result.message, 'login');
        }
    }

    async handleSignup(name, email, password, confirmPassword) {
        if (!name || !email || !password || !confirmPassword) {
            this.view.showError('Please fill in all fields', 'signup');
            return;
        }
        
        if (password !== confirmPassword) {
            this.view.showError('Passwords do not match', 'signup');
            return;
        }
        
        if (password.length < 6) {
            this.view.showError('Password must be at least 6 characters', 'signup');
            return;
        }
        
        const result = await this.model.signup(name, email, password);
        
        if (result.success) {
            this.view.showSuccess('Account created successfully! Redirecting...', 'signup');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            this.view.showError(result.message, 'signup');
        }
    }

    async handleResetPassword(email) {
        if (!email) {
            this.view.showError('Please enter your email', 'forgot');
            return;
        }
        
        const result = await this.model.resetPassword(email);
        
        if (result.success) {
            this.view.showSuccess(result.message, 'forgot');
            setTimeout(() => {
                this.view.showForm('login');
            }, 2000);
        } else {
            this.view.showError(result.message, 'forgot');
        }
    }
}