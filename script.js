const bookForm = document.getElementById("book-form");
const bookList = document.getElementById("book-list");
const searchInput = document.getElementById("search");

let books = [
  {
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    year: 1958
  }
];

bookForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const year = document.getElementById("year").value;

  const book = { title, author, year };
  books.push(book);

  displayBooks(books);
  bookForm.reset();
});

function displayBooks(bookArray) {
  bookList.innerHTML = "";

  bookArray.forEach((book, index) => {
    const li = document.createElement("li");
    li.className = "book";

    li.innerHTML = `
      <span>
        <strong>${book.title}</strong> by ${book.author} (${book.year})
      </span>
      <button class="delete" onclick="deleteBook(${index})">Delete</button>
    `;

    bookList.appendChild(li);
  });
}

function deleteBook(index) {
  books.splice(index, 1);
  displayBooks(books);
}

searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchText) ||
    book.author.toLowerCase().includes(searchText)
  );

  displayBooks(filteredBooks);
});

// Display existing book on page load
displayBooks(books);
