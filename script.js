// ===== ПОИСК ПО САЙТУ =====
document.addEventListener('DOMContentLoaded', function() {
    initSearch();
    initCopyButtons();
    initFAQAccordion();
    initThemeSwitcher();
    initFeedbackSystem();
    initStatusWidget();
    initPasswordGenerator();
    initCalendarFilters();
    initSOSButton();
});

// Кнопка "Наверх"
const backToTop = document.getElementById('up');
//document.body.appendChild(backToTop);
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function initSearch() {
    // Создаем контейнер для поиска, если его нет
    if (!document.querySelector('.search-container')) {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'search-container';
        searchContainer.innerHTML = `
            <input type="text" id="search-input" placeholder="Поиск по сайту...">
            <button id="search-button">Найти</button>
        `;
        // Вставляем после навигации
        const nav = document.querySelector('nav');
        if (nav) {
            nav.parentNode.insertBefore(searchContainer, nav.nextSibling);
        }
    }

    // Добавляем обработчики событий
    const searchButton = document.getElementById('search-button');
    const searchInput = document.getElementById('search-input');
    
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') performSearch();
        });
    }
}

function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    
    if (!query) {
        alert('Введите поисковый запрос');
        return;
    }

    // Простой поиск по текущей странице
    const elementsToSearch = document.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, strong');
    let found = false;
    
    elementsToSearch.forEach(element => {
        const text = element.textContent.toLowerCase();
        if (text.includes(query)) {
            // Подсвечиваем найденный элемент
            element.style.backgroundColor = 'yellow';
            element.style.color = 'black';
            
            // Прокручиваем к нему
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            found = true;
            
            // Убираем подсветку через 3 секунды
            setTimeout(() => {
                element.style.backgroundColor = '';
                element.style.color = '';
            }, 3000);
        }
    });
    
    if (!found) {
        alert('Ничего не найдено по запросу: "' + query + '"');
    }
}

// ===== КНОПКИ КОПИРОВАНИЯ =====
function initCopyButtons() {
    // Ищем все элементы, где может быть нужная информация
    const allElements = document.querySelectorAll('p, li, div, span, strong');
    
    allElements.forEach(element => {
        const text = element.textContent;
        
        // Ищем IP-адреса (например: 192.168.1.1)
        const ipMatch = text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
        // Ищем сетевые пути (например: \\server\printer)
        const pathMatch = text.match(/\\\\[^\s]+/);
        // Ищем команды (например: Win + L)
        const commandMatch = text.match(/(Win|Alt|Ctrl|Shift)\s*\+\s*[A-Z]/i);
        
        let textToCopy = null;
        
        if (ipMatch) {
            textToCopy = ipMatch[0];
        } else if (pathMatch) {
            textToCopy = pathMatch[0];
        } else if (commandMatch) {
            textToCopy = commandMatch[0];
        }
        
        // Если нашли что копировать и в элементе ещё нет кнопки
        if (textToCopy && !element.querySelector('.copy-btn')) {
            const button = document.createElement('button');
            button.className = 'copy-btn';
            button.textContent = 'Копировать';
            button.title = 'Копировать ' + textToCopy;
            
            button.onclick = function(e) {
                e.stopPropagation(); // Чтобы не срабатывали другие клики
                copyToClipboard(textToCopy);
            };
            
            // Добавляем кнопку в конец элемента
            element.appendChild(button);
        }
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Показываем уведомление о успешном копировании
        showCopyNotification('Скопировано: ' + text);
    }).catch(err => {
        console.error('Ошибка копирования: ', err);
        showCopyNotification('Ошибка копирования', true);
    });
}

function showCopyNotification(message, isError = false) {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '10px 15px';
    notification.style.background = isError ? '#e74c3c' : '#2ecc71';
    notification.style.color = 'white';
    notification.style.borderRadius = '5px';
    notification.style.zIndex = '1000';
    notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Убираем уведомление через 3 секунды
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== ИНТЕРАКТИВНЫЙ FAQ =====
function initFAQAccordion() {
    const faqSection = document.getElementById('faq');
    if (!faqSection) return;
    
    const faqItems = faqSection.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('strong');
        const answer = item.querySelector('p');
        
        if (question && answer) {
            const accordionItem = document.createElement('div');
            accordionItem.className = 'faq-accordion';
            
            const questionDiv = document.createElement('div');
            questionDiv.className = 'faq-question';
            questionDiv.innerHTML = question.textContent + ' <span class="arrow">▼</span>';
            
            const answerDiv = document.createElement('div');
            answerDiv.className = 'faq-answer';
            answerDiv.innerHTML = answer.innerHTML;
            
            item.innerHTML = '';
            item.appendChild(questionDiv);
            item.appendChild(answerDiv);
            
            questionDiv.addEventListener('click', function() {
                answerDiv.classList.toggle('open');
                
                const arrow = this.querySelector('.arrow');
                arrow.style.transform = answerDiv.classList.contains('open') 
                    ? 'rotate(180deg)' 
                    : 'rotate(0deg)';
            });
        }
    });
}

// ===== ТЁМНАЯ ТЕМА (ОБНОВЛЁННАЯ ВЕРСИЯ) =====
function initThemeSwitcher() {
    const themeBtn = document.createElement('button');
    themeBtn.innerHTML = '🌙';
    themeBtn.className = 'theme-btn';
    themeBtn.title = 'Сменить тему';
    
    // Стили кнопки (оставляем как у вас)
    themeBtn.style.position = 'fixed';
    themeBtn.style.top = '10px';
    themeBtn.style.right = '20px';
    themeBtn.style.zIndex = '1000';
    themeBtn.style.width = '50px';
    themeBtn.style.height = '50px';
    themeBtn.style.borderRadius = '50%';
    themeBtn.style.border = 'none';
    themeBtn.style.background = '#3498db';
    themeBtn.style.color = 'white';
    themeBtn.style.cursor = 'pointer';
    themeBtn.style.fontSize = '20px';
    themeBtn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    
    // 1. ПРОВЕРЯЕМ СОХРАНЁННУЮ ТЕМУ И ПРИМЕНЯЕМ ЕЁ (ПЕРЕДЕЛАННЫЙ БЛОК)
    // Получаем корневой элемент <html>
    const root = document.documentElement;
    
    // Проверяем, какая тема сохранена
    if (localStorage.getItem('theme') === 'dark') {
        // Вместо добавления класса к body, устанавливаем атрибут для <html>
        root.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '☀️'; // Меняем иконку на "солнце"
    }
    
    // 2. ОБРАБОТЧИК КЛИКА (ПЕРЕДЕЛАННЫЙ БЛОК)
    themeBtn.addEventListener('click', function() {
        // Переключаем не класс, а атрибут 'data-theme'
        if (root.getAttribute('data-theme') === 'dark') {
            // Если тема тёмная, удаляем атрибут (возвращаемся к светлой)
            root.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            this.innerHTML = '🌙'; // Меняем иконку на "луну"
        } else {
            // Если темы нет или она светлая, устанавливаем тёмную
            root.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            this.innerHTML = '☀️'; // Меняем иконку на "солнце"
        }
    });
    
    document.body.appendChild(themeBtn);
}

// ===== ПРОСТАЯ СИСТЕМА ОБРАТНОЙ СВЯЗИ =====
function initFeedbackSystem() {
    // Находим уже существующую форму
    const feedbackForm = document.getElementById('feedback-form');
    if (!feedbackForm) return; // Если формы нет на странице, выходим
    
    // Находим кнопку отправки в форме
    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    const cancelButton = feedbackForm.querySelector('button[type="button"]');
    
    // Обработка отправки формы
    feedbackForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Отменяем стандартную отправку
        
        // Получаем значения полей
        const nameInput = this.querySelector('input[type="text"]');
        const emailInput = this.querySelector('input[type="email"]');
        const messageInput = this.querySelector('textarea');
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        
        // Проверяем заполнение полей
        if (!name) {
            alert('Пожалуйста, введите ваше имя');
            nameInput.focus();
            return;
        }
        
        if (!email) {
            alert('Пожалуйста, введите ваш email');
            emailInput.focus();
            return;
        }
        
        if (!email.includes('@')) {
            alert('Пожалуйста, введите корректный email');
            emailInput.focus();
            return;
        }
        
        if (!message) {
            alert('Пожалуйста, опишите вашу проблему');
            messageInput.focus();
            return;
        }
        
        // В реальном проекте здесь был бы fetch запрос на сервер
        console.log('Отправка формы:', { name, email, message });
        
        // Показываем сообщение об успехе
        alert(`Спасибо, ${name}! Ваше сообщение отправлено.\nМы ответим вам на ${email} в ближайшее время.`);
        
        // Очищаем форму после отправки
        this.reset();
    });
    
    // Обработка кнопки "Отмена"
    if (cancelButton) {
        cancelButton.addEventListener('click', function() {
            feedbackForm.reset();
        });
    }
}

// ===== ВИДЖЕТ СТАТУСА СИСТЕМ =====
function initStatusWidget() {
    const statusWidget = document.querySelector('.status-widget');
    if (!statusWidget) return;
    
    const statusData = {
        email: { status: 'operational', text: 'Работает', lastReport: null },
        '1c': { status: 'operational', text: 'Работает', lastReport: null },
        printers: { status: 'warning', text: 'Перебои', lastReport: null },
        crm: { status: 'down', text: 'Тех. работы', lastReport: null }
    };
    
    // Элементы управления
    const refreshBtn = statusWidget.querySelector('.status-refresh');
    const reportBtns = statusWidget.querySelectorAll('.status-report');
    const lastUpdate = statusWidget.querySelector('.last-update');
    
    // Обновление отображения статуса
    function updateStatusDisplay() {
        Object.entries(statusData).forEach(([systemId, data]) => {
            const item = statusWidget.querySelector(`[data-system="${systemId}"]`);
            if (item) {
                const indicator = item.querySelector('.status-indicator');
                const value = item.querySelector('.status-value');
                
                // Обновляем индикатор и текст
                indicator.className = 'status-indicator';
                indicator.classList.add(`status-${data.status}`);
                value.textContent = data.text;
                
                // Обновляем время последнего отчета
                if (data.lastReport) {
                    const reportBtn = item.querySelector('.status-report');
                    reportBtn.textContent = `Проблема reported ${formatTime(data.lastReport)}`;
                    reportBtn.disabled = true;
                    setTimeout(() => {
                        reportBtn.textContent = 'Сообщить о проблеме';
                        reportBtn.disabled = false;
                    }, 300000); // 5 минут
                }
            }
        });
        
        // Обновляем время последнего обновления
        lastUpdate.textContent = new Date().toLocaleTimeString();
    }
    
    // Форматирование времени
    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // Имитация проверки статуса
    function checkStatus() {
        console.log('Проверяем статус систем...');
        
        // Имитация случайных изменений статуса (в реальном проекте - API запрос)
        const random = Math.random();
        if (random > 0.8) {
            const randomSystem = Object.keys(statusData)[Math.floor(Math.random() * 4)];
            const oldStatus = statusData[randomSystem].status;
            
            // Меняем статус случайным образом
            const statuses = ['operational', 'warning', 'down'];
            statusData[randomSystem].status = statuses.find(s => s !== oldStatus) || 'operational';
            statusData[randomSystem].text = getStatusText(statusData[randomSystem].status);
            
            console.log(`Статус ${randomSystem} изменился: ${oldStatus} → ${statusData[randomSystem].status}`);
        }
        
        updateStatusDisplay();
        
        // Показываем анимацию обновления
        refreshBtn.style.animation = 'spin 0.5s ease';
        setTimeout(() => refreshBtn.style.animation = '', 500);
    }
    
    // Получение текста статуса
    function getStatusText(status) {
        const texts = {
            operational: 'Работает',
            warning: 'Перебои',
            down: 'Не работает'
        };
        return texts[status] || 'Неизвестно';
    }
    
    // Обработчики событий
    refreshBtn.addEventListener('click', checkStatus);
    
    reportBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const systemId = this.dataset.system;
            statusData[systemId].lastReport = new Date();
            
            // Меняем статус на "проблема" при отчете
            if (statusData[systemId].status === 'operational') {
                statusData[systemId].status = 'warning';
                statusData[systemId].text = 'Проверяем проблему';
            }
            
            updateStatusDisplay();
            alert(`Спасибо! Проблема с ${systemId} зарегистрирована. IT-отдел уже в курсе.`);
        });
    });
    
    // Автоматическое обновление каждые 2 минуты
    setInterval(checkStatus, 2 * 60 * 1000);
    
    // Первоначальное обновление
    updateStatusDisplay();
}

// Анимация для кнопки обновления
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ===== ФИЛЬТРАЦИЯ IT-КАЛЕНДАРЯ =====
function initCalendarFilters() {
    const calendarSection = document.querySelector('.calendar-section');
    if (!calendarSection) return;
    
    const filterButtons = calendarSection.querySelectorAll('.filter-btn');
    const calendarItems = calendarSection.querySelectorAll('.calendar-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Убираем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Фильтруем элементы
            calendarItems.forEach(item => {
                if (filter === 'all' || item.dataset.type === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Обработка формы подписки
    const subscribeForm = calendarSection.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`Спасибо! Вы подписались на уведомления. Проверьте почту ${email} для подтверждения.`);
            this.reset();
        });
    }
}

// ===== ГЕНЕРАТОР ПАРОЛЕЙ =====
function initPasswordGenerator() {
    const passwordSection = document.querySelector('.password-generator-section');
    if (!passwordSection) return;
    
    // Элементы
    const passwordDisplay = document.getElementById('generated-password');
    const copyButton = document.getElementById('copy-password');
    const generateButton = document.getElementById('generate-btn');
    const lengthSlider = document.getElementById('password-length');
    const lengthValue = document.getElementById('length-value');
    const numbersCheckbox = document.getElementById('add-numbers');
    const symbolsCheckbox = document.getElementById('add-symbols');
    const strengthValue = document.getElementById('strength-value');
    
    // Корпоративные слова и термины
    const corporateWords = [
        'Энергия', 'Волга', 'Сеть', 'Кабель', 'Свет', 'Мощность',
        'Линия', 'Станция', 'Ток', 'Напряжение', 'Проект', 'IT',
        'Безопасность', 'Сервер', 'СисАдмин', 'ТехПоддержка'
    ];
    
    const corporateAbbreviations = [
        'ЭЛ', 'ВС', 'КЛ', 'СТ', 'МШ', 'НП', 'ТК', 'IT', 'БД', 'СРВ'
    ];
    
    const symbols = ['!', '@', '#', '$', '%', '&', '*', '-', '_', '+', '='];
    
    // Обновление значения длины
    lengthSlider.addEventListener('input', function() {
        lengthValue.textContent = `${this.value} символов`;
    });
    
    // Генерация пароля
    generateButton.addEventListener('click', generatePassword);
    
    // Копирование пароля
    copyButton.addEventListener('click', function() {
        const password = passwordDisplay.textContent;
        if (password && password !== 'Нажмите "Сгенерировать"') {
            navigator.clipboard.writeText(password).then(() => {
                alert('Пароль скопирован в буфер обмена!');
                copyButton.textContent = '✅';
                setTimeout(() => copyButton.textContent = '📋', 2000);
            });
        }
    });
    
    // Функция генерации пароля
    function generatePassword() {
        const length = parseInt(lengthSlider.value);
        const useNumbers = numbersCheckbox.checked;
        const useSymbols = symbolsCheckbox.checked;
        
        let password = '';
        
        // Основное корпоративное слово
        const mainWord = corporateWords[Math.floor(Math.random() * corporateWords.length)];
        password += mainWord;
        
        // Добавляем аббревиатуру
        const abbreviation = corporateAbbreviations[Math.floor(Math.random() * corporateAbbreviations.length)];
        password += abbreviation;
        
        // Добавляем цифры если нужно
        if (useNumbers) {
            const numbers = Math.floor(100 + Math.random() * 900); // 100-999
            password += numbers;
        }
        
        // Добавляем символы если нужно
        if (useSymbols) {
            const symbol = symbols[Math.floor(Math.random() * symbols.length)];
            password += symbol;
        }
        
        // Если пароль слишком короткий, добавляем еще элементов
        while (password.length < length) {
            const randomChoice = Math.random();
            if (randomChoice < 0.3 && useNumbers) {
                password += Math.floor(Math.random() * 10);
            } else if (randomChoice < 0.6 && useSymbols) {
                password += symbols[Math.floor(Math.random() * symbols.length)];
            } else {
                password += corporateAbbreviations[Math.floor(Math.random() * corporateAbbreviations.length)].toLowerCase();
            }
        }
        
        // Обрезаем до нужной длины
        password = password.slice(0, length);
        
        // Перемешиваем символы для безопасности
        password = password.split('').sort(() => Math.random() - 0.5).join('');
        
        // Отображаем пароль
        passwordDisplay.textContent = password;
        
        // Показываем сложность
        updatePasswordStrength(password);
    }
    
    // Оценка сложности пароля
    function updatePasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 12) strength += 2;
        else if (password.length >= 8) strength += 1;
        
        if (/[A-Z]/.test(password)) strength += 1;
        if (/[a-z]/.test(password)) strength += 1;
        if (/[0-9]/.test(password)) strength += 1;
        if (/[^A-Za-z0-9]/.test(password)) strength += 2;
        
        // Убираем старые классы
        strengthValue.className = '';
        
        if (strength <= 2) {
            strengthValue.textContent = 'Слабый';
            strengthValue.classList.add('strength-weak');
        } else if (strength <= 4) {
            strengthValue.textContent = 'Средний';
            strengthValue.classList.add('strength-medium');
        } else {
            strengthValue.textContent = 'Сильный';
            strengthValue.classList.add('strength-strong');
        }
    }
    
    // Генерируем первый пароль при загрузке
    generatePassword();
}

// ===== КРАСНАЯ КНОПКА SOS =====
function initSOSButton() {
    const sosButton = document.getElementById('sos-button');
    
    // Создаем модальное окно
    const sosModal = document.getElementById('sos-modal');

    // Элементы управления
    const form = document.getElementById('sos-form');
    const cancelBtn = sosModal.querySelector('.sos-cancel');
    const textarea = sosModal.querySelector('textarea');
    
    // Открытие модального окна
    sosButton.addEventListener('click', function() {
        if (confirm('🚨 ВЫЗВАТЬ ЭКСТРЕННУЮ IT-ПОДДЕРЖКУ?\n\nЭта кнопка для критических ситуаций, когда работа полностью остановлена.')) {
            sosModal.style.display = 'flex';
            textarea.focus();
        }
    });
    
    // Закрытие модального окна
    cancelBtn.addEventListener('click', function() {
        sosModal.style.display = 'none';
        form.reset();
    });
    
    // Закрытие по клику вне окна
    sosModal.addEventListener('click', function(e) {
        if (e.target === sosModal) {
            sosModal.style.display = 'none';
            form.reset();
        }
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sosModal.style.display === 'flex') {
            sosModal.style.display = 'none';
            form.reset();
        }
    });
    
    // Обработка отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const problem = textarea.value.trim();
        const urgency = this.querySelector('select').value;
        
        if (!problem) {
            alert('Пожалуйста, опишите вашу проблему');
            textarea.focus();
            return;
        }
        
        // Имитация отправки (в реальном проекте - fetch запрос)
        const urgencyText = {
            critical: 'КРИТИЧЕСКАЯ',
            high: 'ВЫСОКАЯ',
            medium: 'СРЕДНЯЯ'
        }[urgency];
        
        alert(`🚨 СООБЩЕНИЕ ОТПРАВЛЕНО!\n\nСрочность: ${urgencyText}\n\nIT-специалист свяжется с вами в течение 5 минут.`);
        
        // Логируем в консоль
        console.log('SOS сообщение:', { problem, urgency: urgencyText, timestamp: new Date().toLocaleString() });
        
        // Закрываем форму и очищаем
        sosModal.style.display = 'none';
        form.reset();
        
        // Мигаем кнопкой для подтверждения
        sosButton.style.animation = 'none';
        setTimeout(() => {
            sosButton.style.backgroundColor = '#27ae60';
            sosButton.textContent = '✓';
        }, 100);
        
        setTimeout(() => {
            sosButton.style.backgroundColor = '#e74c3c';
            sosButton.textContent = 'SOS';
            sosButton.style.animation = 'sos-pulse 2s infinite';
        }, 2000);
    });
}
