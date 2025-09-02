// Скрипт для FAQ аккордеона
document.addEventListener('DOMContentLoaded', function() {
  const faqItems = document.querySelectorAll('.faq-item strong');
  
  faqItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', function() {
      const content = this.nextElementSibling;
      if (!content) return;
      if (content.style.display === 'block') {
        content.style.display = 'none';
      } else {
        content.style.display = 'block';
      }
    });
    
    // Скрываем ответы по умолчанию
    if (item.nextElementSibling) {
      item.nextElementSibling.style.display = 'none';
      item.nextElementSibling.style.marginLeft = '15px';
    }
  });
});

// Кнопка "Наверх"
const backToTop = document.createElement('button');
backToTop.textContent = 'Наверх';
backToTop.style.position = 'fixed';
backToTop.style.bottom = '30px';
backToTop.style.right = '30px';
backToTop.style.padding = '10px 15px';
backToTop.style.fontSize = '14px';
backToTop.style.backgroundColor = '#00509e';
backToTop.style.color = '#fff';
backToTop.style.border = 'none';
backToTop.style.borderRadius = '5px';
backToTop.style.cursor = 'pointer';
backToTop.style.display = 'block'; // всегда видна
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});