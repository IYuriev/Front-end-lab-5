const form = document.getElementById("validationForm");
const modal = document.getElementById("resultModal");
const resultContent = document.getElementById("resultContent");
const closeBtn = document.querySelector(".close");

const patterns = {
  pib: {
    regex: /^[А-ЯІЇЄҐ][а-яіїєґ]+\s[А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/,
    message: "Формат: Прізвище І.Б. (кирилиця, ініціали з крапками)",
  },
  variant: {
    regex: /^\d{2}$/,
    message: "Формат: дві цифри (наприклад, 09)",
  },
  group: {
    regex: /^[А-ЯІЇЄҐ]{2}-\d{2}$/,
    message: "Формат: ТТ-ЧЧ (наприклад, ІМ-33)",
  },
  faculty: {
    regex: /^[А-ЯІЇЄҐ]{4}$/,
    message: "Формат: чотири великі літери кирилиці (наприклад, ФІОТ)",
  },
  birthdate: {
    regex: /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/,
    message: "Формат: ЧЧ.ЧЧ.ЧЧЧЧ (наприклад, 01.01.2000)",
  },
};

Object.keys(patterns).forEach((fieldName) => {
  const input = document.getElementById(fieldName);
  if (input) {
    input.addEventListener("input", function () {
      validateField(this);
    });

    input.addEventListener("blur", function () {
      validateField(this);
    });
  }
});

function validateField(input) {
  const fieldName = input.id;
  const value = input.value.trim();
  const errorSpan = input.nextElementSibling;
  const pattern = patterns[fieldName];

  if (value === "") {
    input.classList.remove("success", "error");
    errorSpan.textContent = "";
    return null;
  }

  if (pattern.regex.test(value)) {
    input.classList.remove("error");
    input.classList.add("success");
    errorSpan.textContent = "";
    return true;
  } else {
    input.classList.remove("success");
    input.classList.add("error");
    errorSpan.textContent = pattern.message;
    return false;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;
  const formData = {};

  Object.keys(patterns).forEach((fieldName) => {
    const input = document.getElementById(fieldName);
    const fieldValid = validateField(input);

    if (fieldValid === false) {
      isValid = false;
    } else if (fieldValid === null) {
      isValid = false;
      input.classList.add("error");
      input.nextElementSibling.textContent = "Це поле обов'язкове";
    } else {
      formData[fieldName] = input.value.trim();
    }
  });

  if (isValid) {
    showResults(formData);
  } else {
    alert("Будь ласка, виправте помилки у формі!");
  }
});

function showResults(data) {
  const labels = {
    pib: "ПІБ",
    variant: "Варіант",
    group: "Група",
    faculty: "Факультет",
    birthdate: "Дата народження",
  };

  let html = '<div style="text-align: left;">';
  html +=
    '<h3 style="color: #27ae60; margin-bottom: 15px;">✓ Всі дані валідні!</h3>';

  Object.keys(data).forEach((key) => {
    html += `<p><strong>${labels[key]}:</strong> ${data[key]}</p>`;
  });

  html += "</div>";

  resultContent.innerHTML = html;
  modal.style.display = "block";
}

closeBtn.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
};

const table = document.getElementById("interactiveTable");
const colorPicker = document.getElementById("colorPicker");
const VARIANT = 9;

function createTable() {
  let cellNumber = 1;

  for (let row = 0; row < 6; row++) {
    const tr = document.createElement("tr");

    for (let col = 0; col < 6; col++) {
      const td = document.createElement("td");
      td.textContent = cellNumber;
      td.dataset.number = cellNumber;
      td.dataset.row = row;
      td.dataset.col = col;

      addCellEventHandlers(td, cellNumber);

      tr.appendChild(td);
      cellNumber++;
    }

    table.appendChild(tr);
  }
}

function addCellEventHandlers(cell, number) {
  cell.addEventListener("mouseover", function () {
    if (parseInt(this.dataset.number) === VARIANT) {
      this.style.backgroundColor = getRandomColor();
    }
  });

  cell.addEventListener("mouseout", function () {
    if (parseInt(this.dataset.number) === VARIANT) {
    }
  });

  cell.addEventListener("click", function (e) {
    if (parseInt(this.dataset.number) === VARIANT) {
      e.stopPropagation();
      this.style.backgroundColor = colorPicker.value;
    }
  });

  cell.addEventListener("dblclick", function () {
    if (parseInt(this.dataset.number) === VARIANT) {
      changeColumnAlternate(this);
    }
  });
}

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function changeColumnAlternate(cell) {
  const col = parseInt(cell.dataset.col);
  const startRow = parseInt(cell.dataset.row);
  const selectedColor = colorPicker.value;

  const allCells = table.querySelectorAll("td");

  allCells.forEach((td) => {
    const tdCol = parseInt(td.dataset.col);
    const tdRow = parseInt(td.dataset.row);

    if (tdCol === col && tdRow >= startRow) {
      const offset = tdRow - startRow;
      if (offset % 2 === 0) {
        td.style.backgroundColor = selectedColor;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  createTable();
});
