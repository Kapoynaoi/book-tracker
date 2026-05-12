// Dashboard Initialization
let dashboardController;

document.addEventListener('DOMContentLoaded', async () => {
    const bookModel = new BookModel();
    const profileModel = new ProfileModel();
    const view = new DashboardView();
    
    dashboardController = new DashboardController(bookModel, view);
    dashboardController.profileModel = profileModel;
    
    window.dashboardController = dashboardController;
    
    await dashboardController.init();
    await dashboardController.loadProfile();
    dashboardController.setupProfileEvents();
    view.setupTheme();
    
    console.log('Dashboard loaded successfully');
});