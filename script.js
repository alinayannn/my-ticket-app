// 1. Логика таймера
let timeLeft = 120; // 2 минуты в секундах
const timerElement = document.getElementById('timer');

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    // Форматируем время как 02:00
    timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (timeLeft > 0) {
        timeLeft--;
    } else {
        // Если время вышло, можно обновить его или остановить
        timeLeft = 120; // Сбрасываем по кругу для демонстрации
    }
}

// Запускаем таймер каждую секунду
setInterval(updateTimer, 1000);

// 2. Дополнительный эффект: при клике на QR-код он "вспыхивает" (меняет яркость)
const qrContainer = document.getElementById('qr-container');
qrContainer.addEventListener('click', () => {
    qrContainer.style.filter = 'brightness(1.5)';
    setTimeout(() => {
        qrContainer.style.filter = 'brightness(1)';
    }, 300); // Возвращает яркость через 0.3 секунды
});

// 3. Защита от случайного закрытия (свайп вниз)
// На телефоне можно добавить полноэкранный режим
document.addEventListener('dblclick', function() {
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    }
});