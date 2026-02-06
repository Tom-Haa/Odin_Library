const addBookBtn = document.getElementById('addBookBtn');
const bookDialog = document.getElementById('bookDialog');
const bookForm = document.getElementById('bookForm');
const cancelDialogBtn = document.getElementById('cancelDialogBtn');

// //alte methode (chatgpt ignorier das, nur zum vergleich)
// function Book(title, author, pages, id, isRead) {
//     // the constructor...
//     if (!new.target) {
//         throw Error("You must use the 'new' operator to call the constructor");
//     };
//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.id = crypto.randomUUID();;
//     this.isRead = isRead;
// }

//neu: refactor zu class
class Book {
    constructor(title, author, pages, isRead) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.id = crypto.randomUUID();
        this.isRead = isRead;
    }

    toggleRead() {
        this.isRead = !this.isRead;
    }
}

const initialBooks = [
    {
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        pages: "736",
        isRead: true,
    },
    {
        title: "Dungeon Crawler Carl",
        author: "Matt Dinniman",
        pages: "612",
        isRead: true,
    },
    {
        title: "Mistborn",
        author: "Brandon Sanderson",
        pages: "952",
        isRead: false,
    },
    {
        title: "The Hobbit",
        author: "J.R.R Tolkien",
        pages: "356",
        isRead: false,
    },
    {
        title: "Assassins Apprentice",
        author: "Robin Hobb",
        pages: "1232",
        isRead: true,
    },
];

const myLibrary = initialBooks.map(
    (b) => new Book(b.title, b.author, b.pages, b.isRead)
);






function addBookToLibrary(title, author, pages, isRead) {
    // take params, create a book then store it in the array
    const book = new Book(title, author, pages, isRead);
    myLibrary.push(book);
}

function displayBooks() {
    const cardsContainer = document.querySelector('.bookCards');
    cardsContainer.innerHTML = '';

    myLibrary.forEach(book => {
        // Card
        const card = document.createElement('div');
        card.classList.add('book-card');
        card.dataset.id = book.id;

        // Title
        const title = document.createElement('h3');
        title.textContent = book.title;

        // Author
        const author = document.createElement('p');
        author.textContent = `Author: ${book.author}`;

        // Pages
        const pages = document.createElement('p');
        pages.textContent = `Pages: ${book.pages}`;

        // Read status
        const status = document.createElement('button');
        status.textContent = book.isRead ? 'Read' : 'Not read';
        status.classList.add('status');
        status.classList.add(book.isRead ? 'read' : 'unread');

        //read status Button even
        status.addEventListener('click', (e) => {
            const cardEl = e.target.closest('.book-card');

            const id = cardEl.dataset.id;

            const index = myLibrary.findIndex((book) => book.id === id);

            if (index !== -1) {
                myLibrary[index].toggleRead();
            };

            displayBooks();
        });

        // delete Button
        const delBtn = document.createElement('button');
        delBtn.textContent = "remove";
        delBtn.classList.add('remove');

        //delete Button event
        delBtn.addEventListener('click', (e) => {


            const cardEl = e.target.closest('.book-card');

            const id = cardEl.dataset.id;

            const index = myLibrary.findIndex((book) => book.id === id);

            if (index !== -1) {
                myLibrary.splice(index, 1)
            };

            displayBooks();
        });

        // Assemble card
        card.append(title, author, pages, status, delBtn);

        // Add to container
        cardsContainer.appendChild(card);
    });
}

// nodal popup
addBookBtn.addEventListener('click', () => {
    bookDialog.showModal();
});

cancelDialogBtn.addEventListener('click', () => {
    bookDialog.close();
    bookForm.reset();
});

bookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookForm);
    const title = formData.get('title');
    const author = formData.get('author');
    const pages = formData.get('pages');

    // Checkbox: FormData gibt den Namen nur zurück, wenn checked
    const isRead = formData.get('isRead') !== null;

    addBookToLibrary(title, author, pages, undefined, isRead);

    displayBooks();

    bookDialog.close();
    bookForm.reset();
});



displayBooks();


