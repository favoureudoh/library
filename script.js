const myLibrary = [];

// Book constructor
function Book(title, author, numOfPages, checkIfRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.numOfPages = numOfPages;
    this.checkIfRead = checkIfRead;
}

// Change a book's read status
Book.prototype.toggleReadStatus = function() {
    this.checkIfRead = !this.checkIfRead;
};

// Add a new book to the library
function addBookToLibrary(title, author, numOfPages, checkIfRead) {
    const myBook = new Book(title, author, numOfPages, checkIfRead);
    myLibrary.push(myBook);
}

// Add some sample books
addBookToLibrary("Things Fall Apart", "Chinua Achebe", 209, true);
addBookToLibrary("Sweet Sixteen", "Bolaji Adebayo", 118, false);
addBookToLibrary("Purple Hibiscus", "Chimamanda Adichie", 307, true);


// Display all books on the page
function displayBooks() {
    const bookContainer = document.querySelector("#book-container");

    // Clear the previous display
    bookContainer.innerHTML = "";

    // Loop through the library array
    myLibrary.forEach(function(book) {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        // Connect this card to its book using the unique ID
        bookCard.dataset.id = book.id;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = `Author: ${book.author}`;

        const pages = document.createElement("p");
        pages.textContent = `Pages: ${book.numOfPages}`;

        const status = document.createElement("p");
        status.textContent = book.checkIfRead ? "Read" : "Not read";

        // Add book information to the card
        bookCard.append(title, author, pages, status);

        // Remove button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            const bookId = bookCard.dataset.id;

            const bookIndex = myLibrary.findIndex(function(item) {
                return item.id === bookId;
            });

            if (bookIndex !== -1) {
                myLibrary.splice(bookIndex, 1);
            }

            displayBooks();
        });

        bookCard.appendChild(removeButton);

        // Read status button
        const toggleButton = document.createElement("button");
        toggleButton.textContent = "Change Read Status";

        toggleButton.addEventListener("click", function() {
            book.toggleReadStatus();
            displayBooks();
        });

        bookCard.appendChild(toggleButton);

        // Add the completed card to the container
        bookContainer.appendChild(bookCard);
    });
}


// Select the dialog elements
const newBookBtn = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const closeDialog = document.querySelector("#close-dialog");

// Open the form
newBookBtn.addEventListener("click", function() {
    bookDialog.showModal();
});

// Close the form
closeDialog.addEventListener("click", function() {
    bookDialog.close();
});


// Handle form submission
const bookForm = document.querySelector("#book-form");

bookForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing
    event.preventDefault();

    // Get values from the form
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = Number(document.querySelector("#pages").value);
    const read = document.querySelector("#read").checked;

    // Add the new book to the array
    addBookToLibrary(title, author, pages, read);

    // Update the displayed books
    displayBooks();

    // Clear the form and close the dialog
    bookForm.reset();
    bookDialog.close();
});


// Display the sample books when the page loads
displayBooks();
