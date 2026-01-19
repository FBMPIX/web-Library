const myLibrary = [];

function Book(title, author, pages, read, id) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = (read == true) ? "Read" : "Haven't Read";
    this.id = id;
    this.info = function () {
        return `The ${this.title},${this.pages} , ${this.read}`;
    };
}
