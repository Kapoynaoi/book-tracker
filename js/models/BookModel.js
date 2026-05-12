// MODEL - Handles book data operations (CRUD)
class BookModel {
    constructor() {
        this.apiUrl = 'http://localhost:3000';
    }

    async getBooks(userId) {
        try {
            const response = await fetch(`${this.apiUrl}/books?userId=${userId}&_sort=dateAdded&_order=desc`);
            const books = await response.json();
            return { success: true, books: books };
        } catch (error) {
            console.error('Get books error:', error);
            return { success: false, message: 'Failed to load books', books: [] };
        }
    }

    async addBook(bookData) {
        try {
            const newBook = {
                ...bookData,
                dateAdded: new Date().toISOString(),
                progress: bookData.progress || 0,
                favorite: bookData.favorite || false
            };
            
            const response = await fetch(`${this.apiUrl}/books`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newBook)
            });
            
            const book = await response.json();
            return { success: true, book: book };
        } catch (error) {
            console.error('Add book error:', error);
            return { success: false, message: 'Failed to add book' };
        }
    }

    async updateBook(id, bookData) {
        try {
            const response = await fetch(`${this.apiUrl}/books/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookData)
            });
            
            const book = await response.json();
            return { success: true, book: book };
        } catch (error) {
            console.error('Update book error:', error);
            return { success: false, message: 'Failed to update book' };
        }
    }

    async deleteBook(id) {
        try {
            await fetch(`${this.apiUrl}/books/${id}`, {
                method: 'DELETE'
            });
            return { success: true };
        } catch (error) {
            console.error('Delete book error:', error);
            return { success: false, message: 'Failed to delete book' };
        }
    }
}