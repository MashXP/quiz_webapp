function showQuestion() {
    resetState();
    const main = document.getElementById('main-content');
    if (main) main.scrollTop = 0;
    
    if (autoMoveTimeout) {
        clearTimeout(autoMoveTimeout);
        autoMoveTimeout = null;
    }
    updateQuestionCounter();
    
    if (lastQuestionIndex !== -1) {
        const lastBlock = document.getElementById(`progress-block-${lastQuestionIndex}`);
        if (lastBlock) {
            lastBlock.classList.remove('current');
        }
    }

    const currentBlock = document.getElementById(`progress-block-${currentQuestionIndex}`);
    if (currentBlock) {
        currentBlock.classList.add('current');
        currentBlock.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    lastQuestionIndex = currentQuestionIndex;

    const question = questions[currentQuestionIndex];
    questionText.innerHTML = question.question; // Use innerHTML for LaTeX rendering

    flagBtn.innerHTML = question.flagged ? FLAGGED_ICON : FLAG_ICON;
    const hintsEl = document.getElementById('keybind-hints');
    hintsEl.classList.remove('hide');
    hintsEl.textContent = delayedFeedbackCheckbox.checked ? HINTS_QUIZ : HINTS_QUIZ_IMM;

    let options = question.shuffledOptions;

    optionsContainer.innerHTML = ''; // Clear previous options
    const optionsWrapper = document.createElement('div');
    optionsWrapper.id = 'options-wrapper'; // New wrapper for options

    const userAnswer = userAnswers[currentQuestionIndex];

    options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerHTML = `<span style="font-weight: bold; margin-right: 10px;">${index + 1}</span> ${option}`;
        button.classList.add('option-btn');
        
        if (userAnswer) {
            if (delayedFeedbackCheckbox.checked) {
                if (userAnswer.selectedAnswer === option) {
                    button.classList.add('selected');
                }
            } else {
                button.disabled = true;
                if (userAnswer.selectedAnswer === option) {
                    button.classList.add(userAnswer.isCorrect ? 'correct' : 'incorrect');
                }
                if (!userAnswer.isCorrect && option === userAnswer.correctAnswer) {
                    button.classList.add('correct');
                }
            }
        }

        button.dataset.index = index;
        button.dataset.option = option; // Store the option text in a dataset attribute
        button.addEventListener('click', () => selectAnswer(button, option));
        optionsWrapper.appendChild(button); // Append to wrapper
    });
    optionsContainer.appendChild(optionsWrapper); // Append wrapper to container

    if (userAnswer && !delayedFeedbackCheckbox.checked) {
        answerSelected = true;
        nextButton.classList.remove('hide');
    }

    // Render LaTeX in the entire question container
    if (typeof renderMathInElement === 'function') {
        renderMathInElement(questionContainer, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ]
        });
    }
}
