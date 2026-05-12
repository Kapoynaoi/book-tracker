class DashboardController {
    constructor(bookModel, view) {
        this.bookModel = bookModel;
        this.view = view;
        this.currentUser = null;
        this.books = [];
        this.profileModel = null;
    }

    async init() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        
        if (!this.currentUser) {
            window.location.href = 'index.html';
            return;
        }
        
        this.view.displayUserInfo(this.currentUser);
        await this.loadBooks();
        this.setupEventListeners();
    }

    async loadBooks() {
        const result = await this.bookModel.getBooks(this.currentUser.id);
        if (result.success) {
            this.books = result.books;
            this.view.displaySummaryCards(this.books);
            this.view.displayCurrentlyReading(this.books);
            this.view.displayFavoriteBooks(this.books);
            this.view.displayRecentlyAdded(this.books);
            this.view.displayBooksTable(this.books);
        } else {
            this.view.showNotification(result.message, 'error');
        }
    }

    async searchBooks(searchTerm) {
        if (!searchTerm) {
            this.view.displayBooksTable(this.books);
        } else {
            const filteredBooks = this.books.filter(book => 
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.genre.toLowerCase().includes(searchTerm.toLowerCase())
            );
            this.view.displayBooksTable(filteredBooks);
        }
    }

    async addBook(bookData) {
        bookData.userId = this.currentUser.id;
        const result = await this.bookModel.addBook(bookData);
        if (result.success) {
            await this.loadBooks();
            this.view.showNotification('Book added successfully!', 'success');
            this.view.closeModal();
        } else {
            this.view.showNotification(result.message, 'error');
        }
    }

    async editBook(id) {
        const book = this.books.find(b => b.id === id);
        if (book) {
            this.view.showModal('edit', book);
        }
    }

    async updateBook(id, bookData) {
        const existingBook = this.books.find(b => b.id === id);
        const updatedBook = { ...existingBook, ...bookData };
        
        const result = await this.bookModel.updateBook(id, updatedBook);
        if (result.success) {
            await this.loadBooks();
            this.view.showNotification('Book updated successfully!', 'success');
            this.view.closeModal();
        } else {
            this.view.showNotification(result.message, 'error');
        }
    }

    async deleteBook(id) {
        if (confirm('Are you sure you want to delete this book?')) {
            const result = await this.bookModel.deleteBook(id);
            if (result.success) {
                await this.loadBooks();
                this.view.showNotification('Book deleted successfully!', 'success');
            } else {
                this.view.showNotification(result.message, 'error');
            }
        }
    }

    async updateProfile(profileData) {
        const result = await this.profileModel.updateProfile(this.currentUser.id, profileData);
        if (result.success) {
            this.currentUser = result.user;
            this.view.displayUserInfo(this.currentUser);
            this.view.displayProfileInfo(this.currentUser);
            this.view.showNotification('Profile updated successfully!', 'success');
        } else {
            this.view.showNotification(result.message, 'error');
        }
    }

    saveAvatar(avatarUrl) {
        this.profileModel.saveAvatar(this.currentUser.id, avatarUrl);
        this.currentUser.profileImage = avatarUrl;
        this.view.showNotification('Profile picture updated!', 'success');
    }

    async loadProfile() {
        this.view.displayProfileInfo(this.currentUser);
    }

    setupProfileEvents() {
        const profileForm = document.getElementById('profileForm');
        const themeSwitch = document.getElementById('themeSwitch');
        
        if (profileForm) {
            profileForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const profileData = this.view.getProfileFormData();
                await this.updateProfile(profileData);
            });
        }
        
        if (themeSwitch) {
            themeSwitch.addEventListener('change', (e) => {
                if (e.target.checked) {
                    document.body.classList.add('dark-theme');
                    document.body.classList.remove('light-theme');
                    this.profileModel.setThemePreference('dark');
                } else {
                    document.body.classList.add('light-theme');
                    document.body.classList.remove('dark-theme');
                    this.profileModel.setThemePreference('light');
                }
            });
        }
        
        this.view.setupAvatarUpload();
    }

    setupEventListeners() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = item.dataset.section;
                this.view.switchView(section);
                document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });
        
        document.getElementById('searchBook')?.addEventListener('input', (e) => {
            this.searchBooks(e.target.value);
        });
        
        document.getElementById('addBookBtn')?.addEventListener('click', () => {
            this.view.showModal('add');
        });
        
        const sidebarLogoutBtn = document.getElementById('sidebarLogoutBtn');
        if (sidebarLogoutBtn) {
            sidebarLogoutBtn.addEventListener('click', () => {
                localStorage.removeItem('currentUser');
                window.location.href = 'index.html';
            });
        }
        
        document.getElementById('bookForm')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            const bookId = document.getElementById('bookId').value;
            const bookData = this.view.getBookFormData();
            
            if (bookId) {
                await this.updateBook(parseInt(bookId), bookData);
            } else {
                await this.addBook(bookData);
            }
        });
        
        document.querySelector('.close')?.addEventListener('click', () => {
            this.view.closeModal();
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === document.getElementById('bookModal')) {
                this.view.closeModal();
            }
        });
    }
}