
const myLibrary = [];

function Book(title, author, pages, read, id) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read === false ? 'Incomplete' : 'Complete';
    this.id = id;
    this.info = function () {
        return `The ${this.title},${this.pages} , ${this.read}`;
    };
}

function addBookToLibrary(book) {
    const bookShelf = document.querySelector(".Bookshelf");
    const bookCont = document.createElement("div");
    bookCont.className = "book";

    bookCont.innerHTML = `
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
        <hr>
        <p class="book-pages"><b>Pages:</b> ${book.pages}</p>
        <p class="book-status"><b>Status:</b> <span class="status-text">${book.read}</span></p>
        <div class="book-controls">
            <button class="status-btn read">Read</button>
            <button class="status-btn delete">Delete</button>
        </div>
    `;

    const bDelete = bookCont.querySelector(".status-btn.delete");
    const bRead = bookCont.querySelector(".status-btn.read");
    const statText = bookCont.querySelector(".status-text");

    bDelete.addEventListener("click", function () {
        const currentIndex = myLibrary.indexOf(book);
        if (currentIndex > -1) myLibrary.splice(currentIndex, 1);
        bookCont.remove();
    });

    bRead.addEventListener("click", function () {
        const isComplete = statText.innerText.toLowerCase() === 'complete';
        const newStatus = isComplete ? 'Incomplete' : 'Complete';
        statText.innerText = newStatus;
        book.read = newStatus;
    });

    myLibrary.push(book);
    bookShelf.append(bookCont);
}

const form = document.querySelector('form');

// Display dialog window
document.querySelector(".action").addEventListener("click", () => {
    document.querySelector("dialog").showModal();
});

form.addEventListener('submit', () => {
    const title = document.querySelector("#book_title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#num_pages").value;
    const radio = document.querySelector('input[name="read_status"]:checked');
    const status = radio.value == 'yes' ? true : false;
    const id = crypto.randomUUID();
    const bookInstance = new Book(title, author, pages, status, id);
    addBookToLibrary(bookInstance);

    form.reset();
});