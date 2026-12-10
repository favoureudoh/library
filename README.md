## 📚 Library

A simple interactive Library application built with HTML, CSS, and JavaScript. It allows users to add books, view their details, remove books, and update their reading status.

### 🛠️ Technologies

* **Structure:** HTML5
* **Styling:** CSS3 (CSS Grid, Flexbox)
* **Functionality:** JavaScript (DOM Manipulation, Constructors, Prototypes)
* **Browser APIs:** HTML Dialog Element, Crypto API

### ✨ Features

* 🟢 **Add Books:** Add books by providing the title, author, number of pages, and reading status.
* 🔵 **Display Books:** View books in individual cards containing their details.
* 🔴 **Remove Books:** Remove books from the library.
* 🟡 **Toggle Read Status:** Change a book's status between Read and Not read.
* 🆔 **Unique Identification:** Assign each book a unique ID using `crypto.randomUUID()`.
* 📝 **Form Dialog:** Open and close a dialog for adding new books.

### 🧠 The Process

Built to practise JavaScript object constructors, prototypes, arrays, and DOM manipulation while keeping book data separate from its visual representation.

```text
User Input ➔ Form Submission ➔ Book Constructor ➔ Library Array ➔ DOM Display
```

* **Book Constructor:** Creates book objects with properties such as title, author, number of pages, reading status, and a unique ID.
* **addBookToLibrary():** Creates new book objects and stores them in the library array.
* **displayBooks():** Loops through the array and dynamically creates book cards on the page.
* **toggleReadStatus():** Uses the Book prototype to update a book's reading status.
* **Event Listeners:** Handle form submission, opening and closing the dialog, removing books, and changing reading status.

### 📚 What I Learned

* Creating objects using constructor functions, using `this` to refer to new object and the `new` keyword.
* Working with object properties, prototypes, and methods.
* Managing collections of objects using arrays and array methods such as `push()`, `findIndex()`, and `splice()`.
* Dynamically creating and updating HTML elements using DOM manipulation.
* Handling user interactions with event listeners.
* Using `data-id` attributes to associate DOM elements with their corresponding objects.
* Preventing default form submission behaviour with `event.preventDefault()`.

### ⚙️ Running the Project

#### Prerequisites

A modern web browser and a code editor.

#### Setup

Clone the repository:

```bash
git clone [https://github.com/favoureudoh/library.git](https://github.com/favoureudoh/library.git)
cd library
```

#### Run the project

Open `index.html` in your browser, or use the Live Server extension in VS Code.

