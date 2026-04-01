const container = document.getElementById("container");

container.innerHTML = "<h2>Loading...</h2>";

fetch("https://www.googleapis.com/books/v1/volumes?q=book&maxResults=10")
  .then(res => res.json())
  .then(data => {
    container.innerHTML = "";

    const books = data.items;

    books.forEach(book => {
      const info = book.volumeInfo;

      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <h3>${info.title}</h3>
        <img src="${info.imageLinks?.thumbnail || ""}" />
        <p>Author: ${info.authors ? info.authors[0] : "Unknown"}</p>
      `;

      container.appendChild(div);
    });
  })
  .catch(() => {
    container.innerHTML = "<h2>Failed to load data</h2>";
  });