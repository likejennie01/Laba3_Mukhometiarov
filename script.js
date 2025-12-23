// Данные для таблицы
const initialData = [
    { character: "Пол Эджкомб", actor: "Том Хэнкс", role: "Надзиратель", note: "Главный герой" },
    { character: "Джон Коффи", actor: "Майкл К. Дункан", role: "Заключённый", note: "Способности исцеления" },
    { character: "Перси Уэтмор", actor: "Даг Хатчинсон", role: "Надзиратель", note: "Жестокий" },
    { character: "Уильям Уортон", actor: "Сэм Рокуэлл", role: "Заключённый", note: "Опасный" }
];

// Элементы DOM для таблицы
const form = document.getElementById('character-form');
const tableBody = document.querySelector('#characters-table tbody');
const inputs = {
    character: document.getElementById('character'),
    actor: document.getElementById('actor'),
    role: document.getElementById('role'),
    note: document.getElementById('note')
};
const errorMessages = {
    character: document.getElementById('character-error'),
    actor: document.getElementById('actor-error'),
    role: document.getElementById('role-error'),
    note: document.getElementById('note-error')
};

// Загрузка данных из localStorage или использование начальных данных
let tableData = JSON.parse(localStorage.getItem('characters')) || initialData;

// Функция для отображения данных в таблице
function renderTable() {
    tableBody.innerHTML = '';
    
    tableData.forEach((item, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${escapeHtml(item.character)}</td>
            <td>${escapeHtml(item.actor)}</td>
            <td>${escapeHtml(item.role)}</td>
            <td>${escapeHtml(item.note)}</td>
            <td><button class="delete-btn" data-index="${index}">Удалить</button></td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Добавление обработчиков событий для кнопок удаления
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            deleteRow(index);
        });
    });
    
    // Сохранение данных в localStorage
    localStorage.setItem('characters', JSON.stringify(tableData));
}

// Функция для экранирования HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Функция для добавления новой строки
function addRow(data) {
    tableData.push(data);
    renderTable();
    form.reset();
    clearErrors();
    
    // Анимация добавления
    const rows = tableBody.querySelectorAll('tr');
    const newRow = rows[rows.length - 1];
    newRow.style.animation = 'fadeIn 0.5s ease-out';
}

// Функция для удаления строки
function deleteRow(index) {
    if (confirm('Вы уверены, что хотите удалить эту запись?')) {
        // Анимация удаления
        const rows = tableBody.querySelectorAll('tr');
        if (rows[index]) {
            rows[index].style.transform = 'translateX(100%)';
            rows[index].style.opacity = '0';
            rows[index].style.transition = 'all 0.3s ease-in-out';
            
            setTimeout(() => {
                tableData.splice(index, 1);
                renderTable();
            }, 300);
        }
    }
}

// Функция для очистки ошибок
function clearErrors() {
    for (const field in inputs) {
        inputs[field].classList.remove('error');
        errorMessages[field].style.display = 'none';
    }
}

// Функция для валидации формы
function validateForm() {
    let isValid = true;
    
    // Проверка на пустые поля
    for (const field in inputs) {
        if (!inputs[field].value.trim()) {
            inputs[field].classList.add('error');
            errorMessages[field].style.display = 'block';
            isValid = false;
        } else {
            inputs[field].classList.remove('error');
            errorMessages[field].style.display = 'none';
        }
    }
    
    return isValid;
}

// Обработчик отправки формы
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        const formData = {
            character: inputs.character.value.trim(),
            actor: inputs.actor.value.trim(),
            role: inputs.role.value.trim(),
            note: inputs.note.value.trim()
        };
        
        addRow(formData);
    }
});

// Обработчики для очистки ошибок при вводе
for (const field in inputs) {
    inputs[field].addEventListener('input', function() {
        if (this.value.trim()) {
            this.classList.remove('error');
            errorMessages[field].style.display = 'none';
        }
    });
}

// Инициализация таблицы при загрузке страницы
document.addEventListener('DOMContentLoaded', renderTable);

// Код для слайдера
const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicatorsContainer = document.getElementById('indicators');

let currentSlide = 0;
const slideCount = document.querySelectorAll('.slide').length;
let autoSlideInterval;
let isTransitioning = false;

// Создание индикаторов
function createIndicators() {
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < slideCount; i++) {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
    }
}

// Функция для перехода к определенному слайду
function goToSlide(index) {
    if (isTransitioning) return;
    
    isTransitioning = true;
    currentSlide = index;
    updateSlider();
    
    // Сбрасываем флаг после завершения анимации
    setTimeout(() => {
        isTransitioning = false;
    }, 500);
}

// Функция для обновления слайдера
function updateSlider() {
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Обновление активного индикатора
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Функция для перехода к следующему слайду
function nextSlide() {
    if (isTransitioning) return;
    currentSlide = (currentSlide + 1) % slideCount;
    goToSlide(currentSlide);
}

// Функция для перехода к предыдущему слайду
function prevSlide() {
    if (isTransitioning) return;
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    goToSlide(currentSlide);
}

// Обработчики событий для кнопок навигации
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Функция для запуска автоматического переключения слайдов
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

// Функция для остановки автоматического переключения слайдов
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Обработчики для паузы автоматического переключения
slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);

// Обработчики для touch событий (мобильные устройства)
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoSlide();
});

slider.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
    startAutoSlide();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

// Инициализация слайдера
document.addEventListener('DOMContentLoaded', function() {
    createIndicators();
    startAutoSlide();
});

// Обработчик для клавиатуры
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});