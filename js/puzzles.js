document.addEventListener('DOMContentLoaded', () => {
    // PUZZLE 1: FOCUS THE LENS
    const focusSlider = document.getElementById('focus-slider');
    const focusImage = document.getElementById('focus-image');
    const viewProjectsBtn = document.getElementById('view-projects-btn');

    if (focusSlider) {
        focusSlider.addEventListener('input', () => {
            
            const blurAmount = 10 - (focusSlider.value / 10);
            focusImage.style.filter = `blur(${blurAmount}px)`;

            if (focusSlider.value >= 90) {
                viewProjectsBtn.classList.remove('hidden');
            } else {
                viewProjectsBtn.classList.add('hidden');
            }
        });
    }
});