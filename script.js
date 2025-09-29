// Tapşırıq 1
const infoText = document.getElementById('infoText');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
    if (infoText.style.display === 'none') {
        infoText.style.display = 'block';
        toggleBtn.textContent = 'Gizlət';
    } else {
        infoText.style.display = 'none';
        toggleBtn.textContent = 'Göstər';
    }
});

// Tapşırıq 2
const counterSpan = document.getElementById('counter');
const increaseBtn = document.getElementById('increaseBtn');

increaseBtn.addEventListener('click', () => {
    let currentCount = parseInt(counterSpan.textContent);
    currentCount++;
    counterSpan.textContent = currentCount;
});

// Tapşırıq 3
const listItems = document.querySelectorAll('.shopping-list li');

listItems.forEach(item => {
    const clickHandler = () => {
        item.classList.add('completed');
        item.removeEventListener('click', clickHandler);
    };
    
    item.addEventListener('click', clickHandler);
});