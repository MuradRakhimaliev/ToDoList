const change = document.querySelector(".header__change"),
      headerList = document.querySelector(".header__list"),
      lang = document.querySelector(".lang"),
      navTitle = document.querySelector(".nav__title"),
      headerTitle = document.querySelector(".header__title"),
      headerChange = document.querySelector(".header__change"),
      modal = document.querySelector(".modal"),
      changeList = document.querySelector(".change"),
      changeCard1 = document.querySelector(".chanege__card-btn1"),
      changeCard2 = document.querySelector(".chanege__card-btn2"),
      titleInput = document.querySelector('.modal__card-inp:nth-of-type(1)'),
      contentInput = document.querySelector('.modal__card-inp:nth-of-type(2)');

let editing = null;

change.addEventListener("click", () => {
    const allCards = document.querySelectorAll(".header__card");
    allCards.forEach(card => {
        card.classList.toggle("header__card2");
    });
    headerList.classList.toggle("active");

    if(headerChange.innerHTML == "Список") {
        headerChange.innerHTML = "Сетка";
    }
    else if(headerChange.innerHTML == "Сетка") {
        headerChange.innerHTML = "Список";
    }
    else if(headerChange.innerHTML == "Roʻyxat") {
        headerChange.innerHTML = "Setka";
    }
    else if(headerChange.innerHTML == "Setka") {
        headerChange.innerHTML = "Roʻyxat";
    }
});
lang.addEventListener("click", () => {
    const allCards = document.querySelectorAll(".header__card");

    if (lang.innerHTML == "RU") {
        lang.innerHTML = "UZ";
        navTitle.innerHTML = "Eslatmalar";
        headerTitle.innerHTML = "Barcha eslatmalar";

        if (headerList.classList.contains("active")) {
            headerChange.innerHTML = "Roʻyxat";
        } else {
            headerChange.innerHTML = "Setka";
        }

        allCards.forEach(card => {
            card.querySelector(".header__card-btn1").innerHTML = "O'ZGARTIRISH";
            card.querySelector(".header__card-btn2").innerHTML = "O'CHIRISH";
        });
    } else {
        lang.innerHTML = "RU";
        navTitle.innerHTML = "Заметки";
        headerTitle.innerHTML = "Все заметки";

        if (headerList.classList.contains("active")) {
            headerChange.innerHTML = "Список";
        } else {
            headerChange.innerHTML = "Сетка";
        }

        allCards.forEach(card => {
            card.querySelector(".header__card-btn1").innerHTML = "РЕДАКТИРОВАТЬ";
            card.querySelector(".header__card-btn2").innerHTML = "УДАЛИТЬ";
        });
    }
});


changeList.addEventListener("click", () => {
    modal.classList.add("active");
});

changeCard2.addEventListener("click", () => {
    modal.classList.remove("active");
    editing = null;
});

changeCard1.addEventListener("click", () => {
    const title = titleInput.value;
    const content = contentInput.value;

    if (!title || !content) {
        alert("Заполните все поля");
        return;
    }

    if (editing) {
        editing.querySelector(".header__card-title").innerHTML = title;
        editing.querySelector(".header__card-text").innerHTML = content;
        editing = null;
    } else {
        const card = document.createElement("div");
        card.className = "header__card";

        if (headerList.classList.contains("active")) {
            card.classList.add("header__card2");
        }

        const date = new Date().toLocaleDateString();

        card.innerHTML = `
            <h2 class="header__card-title">${title}</h2>
            <h4 class="header__card-date">${date}</h4>
            <p class="header__card-text">${content}</p>
            <form class="form">
                <button type="button" class="header__card-btn1">${lang.innerHTML === "UZ" ? "O'ZGARTIRISH" : "РЕДАКТИРОВАТЬ"}</button>
                <button type="button" class="header__card-btn2">${lang.innerHTML === "UZ" ? "O'CHIRISH" : "УДАЛИТЬ"}</button>
            </form>
        `;

        const delBtn = card.querySelector(".header__card-btn2");
        delBtn.addEventListener("click", () => {
            card.remove();
        });

        const editBtn = card.querySelector(".header__card-btn1");
        editBtn.addEventListener("click", () => {
            titleInput.value = card.querySelector(".header__card-title").innerHTML;
            contentInput.value = card.querySelector(".header__card-text").innerHTML;
            editing = card;
            modal.classList.add("active");
        });

        headerList.insertBefore(card, changeList);
    }

    titleInput.value = "";
    contentInput.value = "";
    modal.classList.remove("active");
});
