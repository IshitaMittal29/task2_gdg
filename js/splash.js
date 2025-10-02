document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const body = document.querySelector('body');

    const startGame = () => {
        body.classList.add('fade-out');
        setTimeout(() => {
            window.location.href = 'game.html';
        }, 500); 
    };

    if (startBtn) {
        startBtn.addEventListener('click', (event) => {
            event.preventDefault(); 
            startBtn.textContent = 'LOADING...';
            
            startGame();
        });
    }
});