document.addEventListener('DOMContentLoaded', () => {
    // LEVEL TRANSITION LOGIC
    function transitionToLevel(targetLevelId) {
        const currentLevel = document.querySelector('.level.active');
        if (currentLevel) {
            currentLevel.classList.remove('active');
        }
        const targetLevel = document.getElementById(targetLevelId);
        if (targetLevel) {
            targetLevel.classList.add('active');
        }
    }

    // PUZZLE 1: FOCUS THE LENS
    const focusSlider = document.getElementById('focus-slider');
    const focusImage = document.getElementById('focus-image');
    const viewProjectsBtn = document.getElementById('view-projects-btn');

    if (focusSlider && focusImage && viewProjectsBtn) {
        focusSlider.addEventListener('input', () => {
            const blurAmount = 10 - (focusSlider.value / 10);
            focusImage.style.filter = `blur(${blurAmount}px)`;

            if (focusSlider.value >= 90) {
                viewProjectsBtn.classList.remove('hidden');
            } else {
                viewProjectsBtn.classList.add('hidden');
            }
        });

        viewProjectsBtn.addEventListener('click', () => {
            transitionToLevel('level2');
        });
    }

    // PUZZLE 2: MEMORY MATCH
    const startPuzzle2Btn = document.getElementById('start-puzzle2-btn');
    const puzzle2Container = document.getElementById('puzzle2-container');
    const cards = document.querySelectorAll('.memory-card');
    const viewSkillsBtn = document.getElementById('view-skills-btn');

    if (startPuzzle2Btn && puzzle2Container && cards.length > 0 && viewSkillsBtn) {
        let hasFlippedCard = false;
        let lockBoard = false;
        let firstCard, secondCard;
        let matchedPairs = 0;
        const totalPairs = cards.length / 2;

        function flipCard() {
            if (lockBoard) return;
            if (this === firstCard) return;
            this.classList.add('flip');
            if (!hasFlippedCard) {
                hasFlippedCard = true;
                firstCard = this;
                return;
            }
            secondCard = this;
            checkForMatch();
        }

        function checkForMatch() {
            let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
            isMatch ? disableCards() : unflipCards();
        }

        function disableCards() {
            firstCard.removeEventListener('click', flipCard);
            secondCard.removeEventListener('click', flipCard);
            matchedPairs++;
            if (matchedPairs === totalPairs) {
                viewSkillsBtn.classList.remove('hidden');
            }
            resetBoard();
        }

        function unflipCards() {
            lockBoard = true;
            setTimeout(() => {
                firstCard.classList.remove('flip');
                secondCard.classList.remove('flip');
                resetBoard();
            }, 1000);
        }

        function resetBoard() {
            [hasFlippedCard, lockBoard] = [false, false];
            [firstCard, secondCard] = [null, null];
        }
        
        (function shuffle() {
            cards.forEach(card => {
                let randomPos = Math.floor(Math.random() * cards.length);
                card.style.order = randomPos;
            });
        })();

        startPuzzle2Btn.addEventListener('click', () => {
            puzzle2Container.classList.remove('hidden');
            startPuzzle2Btn.classList.add('hidden');
        });

        viewSkillsBtn.addEventListener('click', () => {
            transitionToLevel('level3');
        });

        cards.forEach(card => card.addEventListener('click', flipCard));
    }

    // PUZZLE 3: PACK YOUR GEAR (DRAG & DROP)
    const gearItems = document.querySelectorAll('.gear-item');
    const gearBag = document.getElementById('gear-bag');
    const viewContactBtn = document.getElementById('view-contact-btn');
    
    if (gearItems.length > 0 && gearBag && viewContactBtn) {
        const correctOrder = ['photo', 'design', 'video'];
        let packedItems = [];

        gearItems.forEach(item => {
            item.addEventListener('dragstart', () => {
                item.classList.add('dragging');
            });
            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });
        });

        gearBag.addEventListener('dragover', e => {
            e.preventDefault();
            gearBag.classList.add('dragover');
        });
        gearBag.addEventListener('dragleave', () => {
            gearBag.classList.remove('dragover');
        });
        gearBag.addEventListener('drop', e => {
            e.preventDefault();
            gearBag.classList.remove('dragover');
            const draggingItem = document.querySelector('.dragging');
            if (draggingItem) {
                gearBag.appendChild(draggingItem);
                packedItems.push(draggingItem.dataset.skill);
                draggingItem.setAttribute('draggable', 'false');

                if (packedItems.length === correctOrder.length) {
                    let isCorrect = true;
                    for (let i = 0; i < correctOrder.length; i++) {
                        if (packedItems[i] !== correctOrder[i]) {
                            isCorrect = false;
                            break;
                        }
                    }
                    if (isCorrect) {
                        viewContactBtn.classList.remove('hidden');
                        gearBag.style.borderColor = '#0f0';
                    } else {
                        gearBag.style.borderColor = '#f00';
                    }
                }
            }
        });

        viewContactBtn.addEventListener('click', () => {
            transitionToLevel('level4');
        });
    }

});