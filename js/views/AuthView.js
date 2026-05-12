class AuthView {
    constructor() {
        this.loginForm = document.getElementById('loginForm');
        this.signupForm = document.getElementById('signupForm');
        this.forgotForm = document.getElementById('forgotForm');
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('showSignup')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('signup');
        });
        
        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('login');
        });
        
        document.getElementById('showForgot')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('forgot');
        });
        
        document.getElementById('backToLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showForm('login');
        });
    }

    showForm(formName) {
        this.loginForm.classList.remove('active');
        this.signupForm.classList.remove('active');
        this.forgotForm.classList.remove('active');
        
        if (formName === 'login') this.loginForm.classList.add('active');
        else if (formName === 'signup') this.signupForm.classList.add('active');
        else if (formName === 'forgot') this.forgotForm.classList.add('active');
        
        this.clearErrors();
    }

    showError(message, form) {
        const errorDiv = document.getElementById(`${form}Error`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
            setTimeout(() => {
                errorDiv.style.display = 'none';
            }, 3000);
        }
    }

    showSuccess(message, form) {
        const errorDiv = document.getElementById(`${form}Error`);
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.className = 'success-message';
            setTimeout(() => {
                errorDiv.style.display = 'none';
                errorDiv.className = 'error-message';
            }, 3000);
        }
    }

    clearErrors() {
        const errors = document.querySelectorAll('.error-message, .success-message');
        errors.forEach(error => {
            error.style.display = 'none';
            error.textContent = '';
        });
    }

    getLoginData() {
        return {
            email: document.getElementById('loginEmail').value,
            password: document.getElementById('loginPassword').value
        };
    }

    getSignupData() {
        return {
            name: document.getElementById('signupName').value,
            email: document.getElementById('signupEmail').value,
            password: document.getElementById('signupPassword').value,
            confirmPassword: document.getElementById('signupConfirmPassword').value
        };
    }

    getForgotData() {
        return {
            email: document.getElementById('forgotEmail').value
        };
    }
}