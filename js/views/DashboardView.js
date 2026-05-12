class DashboardView {
    displayUserInfo(user) {
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userAvatar').src = user.profileImage;
        document.getElementById('welcomeName').textContent = user.name;
    }

    displaySummaryCards(books) {
        const total = books.length;
        const read = books.filter(b => b.status === 'read').length;
        const reading = books.filter(b => b.status === 'reading').length;
        const favorites = books.filter(b => b.favorite === true).length;
        
        document.getElementById('totalBooks').textContent = total;
        document.getElementById('booksRead').textContent = read;
        document.getElementById('readingBooks').textContent = reading;
        document.getElementById('favoriteBooks').textContent = favorites;
    }

    displayCurrentlyReading(books) {
        const readingBooks = books.filter(b => b.status === 'reading');
        const container = document.getElementById('currentlyReadingList');
        
        if (readingBooks.length === 0) {
            container.innerHTML = '<p style="color: #a3c0b0;">No books currently reading. Add one!</p>';
            return;
        }
        
        container.innerHTML = readingBooks.map(book => `
            <div class="book-card">
                <h4>${this.escapeHtml(book.title)}</h4>
                <p>${book.year} • ${this.escapeHtml(book.author)}</p>
                <p>${this.escapeHtml(book.genre)}</p>
                <div class="book-progress">
                    <div class="progress-bar" style="width: ${book.progress}%"></div>
                </div>
                <p style="margin-top: 8px;">Progress: ${book.progress}%</p>
            </div>
        `).join('');
    }

    displayFavoriteBooks(books) {
        const favoriteBooks = books.filter(b => b.favorite === true);
        const container = document.getElementById('favoriteBooksList');
        
        if (favoriteBooks.length === 0) {
            container.innerHTML = '<p style="color: #a3c0b0;">No favorite books yet. Mark some as favorites!</p>';
            return;
        }
        
        container.innerHTML = favoriteBooks.slice(0, 4).map(book => `
            <div class="book-card">
                <h4>${this.escapeHtml(book.title)}</h4>
                <p>${book.year} • ${this.escapeHtml(book.author)}</p>
                <p>${this.escapeHtml(book.genre)}</p>
                <span class="status-badge status-${book.status}">${book.status.replace('-', ' ')}</span>
            </div>
        `).join('');
    }

    displayRecentlyAdded(books) {
        const recentlyAdded = [...books].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        const container = document.getElementById('recentlyAddedList');
        
        if (recentlyAdded.length === 0) {
            container.innerHTML = '<p style="color: #a3c0b0;">No books added yet. Add your first book!</p>';
            return;
        }
        
        container.innerHTML = recentlyAdded.slice(0, 4).map(book => `
            <div class="book-card">
                <h4>${this.escapeHtml(book.title)}</h4>
                <p>${book.year} • ${this.escapeHtml(book.author)}</p>
                <p>${this.escapeHtml(book.genre)}</p>
                <span class="status-badge status-${book.status}">${book.status.replace('-', ' ')}</span>
            </div>
        `).join('');
    }

    displayBooksTable(books) {
        const tbody = document.getElementById('booksTableBody');
        
        if (books.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No books found. Add your first book!</td></tr>';
            return;
        }
        
        tbody.innerHTML = books.map(book => `
            <tr>
                <td data-label="Title">${this.escapeHtml(book.title)}</td>
                <td data-label="Year">${book.year}</td>
                <td data-label="Author">${this.escapeHtml(book.author)}</td>
                <td data-label="Genre">${this.escapeHtml(book.genre)}</td>
                <td data-label="Status"><span class="status-badge status-${book.status}">${book.status.replace('-', ' ')}</span></td>
                <td data-label="Actions">
                    <div class="action-buttons">
                        <button class="edit-btn" onclick="window.dashboardController.editBook(${book.id})">Edit</button>
                        <button class="delete-btn" onclick="window.dashboardController.deleteBook(${book.id})">Delete</button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    showModal(mode, book = null) {
        const modal = document.getElementById('bookModal');
        const modalTitle = document.getElementById('modalTitle');
        const form = document.getElementById('bookForm');
        
        form.reset();
        document.getElementById('bookId').value = '';
        
        if (mode === 'add') {
            modalTitle.textContent = 'Add New Book';
        } else if (mode === 'edit' && book) {
            modalTitle.textContent = 'Edit Book';
            document.getElementById('bookId').value = book.id;
            document.getElementById('bookTitle').value = book.title;
            document.getElementById('bookYear').value = book.year;
            document.getElementById('bookAuthor').value = book.author;
            document.getElementById('bookGenre').value = book.genre;
            document.getElementById('bookStatus').value = book.status;
            document.getElementById('bookProgress').value = book.progress;
            document.getElementById('bookFavorite').checked = book.favorite;
        }
        
        modal.style.display = 'block';
    }

    closeModal() {
        const modal = document.getElementById('bookModal');
        modal.style.display = 'none';
        document.getElementById('bookForm').reset();
        document.getElementById('bookId').value = '';
    }

    getBookFormData() {
        return {
            title: document.getElementById('bookTitle').value,
            year: parseInt(document.getElementById('bookYear').value),
            author: document.getElementById('bookAuthor').value,
            genre: document.getElementById('bookGenre').value,
            status: document.getElementById('bookStatus').value,
            progress: parseInt(document.getElementById('bookProgress').value),
            favorite: document.getElementById('bookFavorite').checked
        };
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    switchView(viewName) {
        document.getElementById('dashboardView').classList.remove('active');
        document.getElementById('booksView').classList.remove('active');
        document.getElementById('profileView').classList.remove('active');
        
        if (viewName === 'dashboard') document.getElementById('dashboardView').classList.add('active');
        else if (viewName === 'books') document.getElementById('booksView').classList.add('active');
        else if (viewName === 'profile') document.getElementById('profileView').classList.add('active');
    }

    displayProfileInfo(user) {
        const avatarImg = document.getElementById('profileAvatar');
        if (avatarImg) avatarImg.src = user.profileImage || `https://ui-avatars.com/api/?background=4c6b5e&color=fff&name=${encodeURIComponent(user.name)}`;
        
        const nameInput = document.getElementById('profileName');
        if (nameInput) nameInput.value = user.name || '';
        
        const emailInput = document.getElementById('profileEmail');
        if (emailInput) emailInput.value = user.email || '';
        
        const locationInput = document.getElementById('profileLocation');
        if (locationInput) locationInput.value = user.location || '';
        
        const languageSelect = document.getElementById('profileLanguage');
        if (languageSelect) languageSelect.value = user.language || 'english';
        
        const bioTextarea = document.getElementById('profileBio');
        if (bioTextarea) bioTextarea.value = user.bio || '';
        
        const genreInput = document.getElementById('profileFavoriteGenre');
        if (genreInput) genreInput.value = user.favoriteGenre || '';
        
        const goalInput = document.getElementById('profileReadingGoal');
        if (goalInput) goalInput.value = user.readingGoal || '';
    }

    getProfileFormData() {
        return {
            name: document.getElementById('profileName')?.value || '',
            location: document.getElementById('profileLocation')?.value || '',
            language: document.getElementById('profileLanguage')?.value || 'english',
            bio: document.getElementById('profileBio')?.value || '',
            favoriteGenre: document.getElementById('profileFavoriteGenre')?.value || '',
            readingGoal: parseInt(document.getElementById('profileReadingGoal')?.value) || 0
        };
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        const themeSwitch = document.getElementById('themeSwitch');
        
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            if (themeSwitch) themeSwitch.checked = true;
        } else {
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
            if (themeSwitch) themeSwitch.checked = false;
        }
    }

    setupAvatarUpload() {
        const avatarInput = document.getElementById('avatarInput');
        const avatarUploadBtn = document.getElementById('avatarUploadBtn');
        const profileAvatar = document.getElementById('profileAvatar');
        const userAvatar = document.getElementById('userAvatar');
        
        if (avatarUploadBtn) {
            avatarUploadBtn.addEventListener('click', () => {
                if (avatarInput) avatarInput.click();
            });
        }
        
        if (avatarInput) {
            avatarInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const avatarUrl = event.target.result;
                        if (profileAvatar) profileAvatar.src = avatarUrl;
                        if (userAvatar) userAvatar.src = avatarUrl;
                        if (window.dashboardController) {
                            window.dashboardController.saveAvatar(avatarUrl);
                        }
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    }

    escapeHtml(str) {
        if (!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }
}