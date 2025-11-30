let myLibrary = [];

function Book(name, author, pages, status, posicion) {
  this.name = name;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.posicion = posicion;

  this.buttonDel = document.createElement("button");
  this.buttonDel.textContent = "Delete Me!";
  this.buttonDel.classList.add('buttonDel');

  this.buttonStatus = document.createElement("button");

  this.changeColor = function() {
    if (this.status === "r") {
      console.log("leido")
      this.buttonStatus.textContent = "Read";
      this.buttonStatus.style.backgroundColor = "rgb(210, 131, 131)"
    }
    else {
      console.log("no leido")
      this.buttonStatus.textContent = "Not Read";
      this.buttonStatus.style.backgroundColor = "rgb(205, 187, 221)"
    }
  }

  this.changeStatus = function() {
    console.log("a1hhhhh", this.status)
    if (this.status === "r") {
        this.status = "n";
    }
    else {
        this.status = "r";
    }
    console.log("e1hhhhh", this.status)
    eraseBooks()
    displayBooks()
    }

  this.cutBook = function() {
    console.log("a2hhhhh")
    myLibrary.splice(posicion, 1);
    console.log(myLibrary)
    changePosicion()
    eraseBooks()
    displayBooks()
    }
  
  this.buttonStatus.onclick = this.changeStatus.bind(this); // bind enlaza a las funciones anteriores
  this.buttonDel.onclick = this.cutBook.bind(this);

  }

function addBookToLibrary(name, author, pages, status) {
  // take params, create a book then store it in the array
  posicion = myLibrary.length
  newbook = new Book(name, author, pages, status, posicion);
  myLibrary.push(newbook);
}

function eraseBooks() {
    container.innerHTML = ''
}

function displayBooks() {
    const container = document.querySelector("#container")

    for (let i = 0; i < myLibrary.length; i++) {
        const div = document.createElement("div");
        div.classList.add('bookdiv');
        div.style.backgroundColor = "blue"
        div.style.color = "white"
        // div.classList.add("div");
        
        // Create title span
        const titleSpan = document.createElement("span");
        titleSpan.classList.add("title");
        titleSpan.textContent = myLibrary[i].name;
        div.appendChild(titleSpan);
        div.appendChild(document.createElement("br"));
        
        // Create author span
        const authorSpan = document.createElement("span");
        authorSpan.classList.add("author");
        authorSpan.textContent = "author: " + myLibrary[i].author;
        div.appendChild(authorSpan);
        div.appendChild(document.createElement("br"));
        
        // Create pages span
        const pagesSpan = document.createElement("span");
        pagesSpan.classList.add("pages");
        pagesSpan.textContent = "pages: " + myLibrary[i].pages;
        div.appendChild(pagesSpan);
        div.appendChild(document.createElement("br"));
        
        
        myLibrary[i].changeColor()
        div.appendChild(myLibrary[i].buttonDel)
        div.appendChild(myLibrary[i].buttonStatus)
        container.appendChild(div)
    }
}

function changePosicion() {
  for (let i = 0; i < myLibrary.length; i++) {
    myLibrary[i].posicion = i;
}
}

// ----------------------------------------------

const form = document.getElementById('Form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = new FormData(form);

    let libro = formData.get('libro');
    let autor = formData.get('autor');
    let pags = formData.get('pags');
    let status = formData.get('status');
    

    console.log('libro:', libro);
    console.log('autor:', autor);
    console.log(pags);
    console.log(status);

    let book = addBookToLibrary(libro, autor, pags, status)
    eraseBooks()
    displayBooks()
});

// ----------------------------------------------





// ----------------------------------------------

let book1 = addBookToLibrary("Caro", "lina", "15", "r")
let book2 = addBookToLibrary("Haro", "lina", "35", "n")
let book3 = addBookToLibrary("Karo", "lina", "2", "n")

displayBooks()

// hay que cambiar la posición de las nuevas cosas en this.posicion