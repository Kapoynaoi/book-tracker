// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    const model = new AuthModel();
    const view = new AuthView();
    const controller = new AuthController(model, view);
    
    // Login button handler
    document.getElementById('loginBtn')?.addEventListener('click', () => {
        const { email, password } = view.getLoginData();
        controller.handleLogin(email, password);
    });
    
    // Signup button handler
    document.getElementById('signupBtn')?.addEventListener('click', () => {
        const { name, email, password, confirmPassword } = view.getSignupData();
        controller.handleSignup(name, email, password, confirmPassword);
    });
    
    // Reset password button handler
    document.getElementById('resetBtn')?.addEventListener('click', () => {
        const { email } = view.getForgotData();
        controller.handleResetPassword(email);
    });
    
    // Enter key handlers
    document.getElementById('loginPassword')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const { email, password } = view.getLoginData();
            controller.handleLogin(email, password);
        }
    });
    
    document.getElementById('signupConfirmPassword')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const { name, email, password, confirmPassword } = view.getSignupData();
            controller.handleSignup(name, email, password, confirmPassword);
        }
    });
});