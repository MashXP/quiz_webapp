const appContainer = document.getElementById('app-container');
const dropZoneContainer = document.getElementById('drop-zone-container');
const dropZone = document.getElementById('drop-zone');
const verticalProgressBar = document.getElementById('vertical-progress-bar');
const questionContainer = document.getElementById('question-container');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-btn');
const resultsContainer = document.getElementById('results-container');
const scoreElement = document.getElementById('score');
const totalQuestionsElement = document.getElementById('total-questions');
const detailedResultsContainer = document.getElementById('detailed-results');
const restartButton = document.getElementById('restart-btn');
const downloadButton = document.getElementById('download-btn');
const shuffleQuestionsCheckbox = document.getElementById('shuffle-questions-checkbox');
const shuffleChoicesCheckbox = document.getElementById('shuffle-choices-checkbox');
const quizFileNameElement = document.getElementById('quiz-file-name');
const fileUpload = document.getElementById('file-upload');
const delayedFeedbackCheckbox = document.getElementById('delayed-feedback-checkbox');
const autoMoveCheckbox = document.getElementById('auto-move-checkbox');
const flagBtn = document.getElementById('flag-btn');
const FLAG_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
const HINTS_QUIZ = '↑↓ navigate · 1-9 answer · F flag · ⏎ next';
const HINTS_QUIZ_IMM = '↑↓ navigate · 1-9 answer · ⏎ next';
const HINTS_RESULTS = 'R redo · Esc home';
const FLAGGED_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>';
const homeBtn = document.getElementById('home-btn');
const submitBtn = document.getElementById('submit-btn');
const versionDisplay = document.getElementById('version-display');
const toggleProgressBtn = document.getElementById('toggle-progress-btn');
const hotDirectoryListContainer = document.getElementById('hot-directory-list-container');
const recommendedQuizzesContainer = document.getElementById('recommended-quizzes-container');
const universalInput = document.getElementById('universal-input');
const universalLoadBtn = document.getElementById('universal-load-btn');
const filterIncorrectCheckbox = document.getElementById('filter-incorrect-checkbox');

const VERSION = "1.3.3";
if (versionDisplay) {
    versionDisplay.textContent = `v${VERSION}`;
}

const recommendedQuizzes = [
    // {
    //     name: 'BK - Cell Biology (2025)',
    //     url: 'https://github.com/MashXP/BK_CellBiology/tree/master/quiz/'
    // },
    // {
    //     name: 'Cell Biology (Midterm)',
    //     url: 'https://github.com/MashXP/BK_CellBiology/tree/master/quiz/BK_midterm'
    // },
    // {
    //     name: 'Cell Biology (Finalterm)',
    //     url: 'https://github.com/MashXP/BK_CellBiology/tree/master/quiz/BK_finalterm'
    // },
    // {
    //     name: 'BK - Microbiology (2025)',
    //     url: 'https://github.com/MashXP/BK_Microbiology/tree/master/quiz/'
    // },
    // {
    //     name: 'BK - Mass Transfer Process & Equipment (2025)',
    //     url: 'https://github.com/MashXP/BK_MassTransfer/tree/master/quiz/'
    // },
    // {
    //     name: 'BK - Scientific Socialism - Finals (2025)',
    //     url: 'https://github.com/MashXP/BK_XHCN/tree/master/quiz/'
    // }
    {
        name: 'BK - Microbial Fermentation (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_Fermentation/quiz'
    },
    {
        name: 'BK - Molecular Biology (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_MolecularBiology/quiz'
    },
    {
        name: 'BK - Cell Technology: Animal (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_CellTech/quiz/animal'
    },
    {
        name: 'BK - Cell Technology: Plant (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_CellTech/quiz/plant'
    },
    {
        name: 'BK - Laboratory Of Unit Operations (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_MechLabs/quiz'
    },
    {
        name: 'BK - History of Vietnamese Communist Party (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_LSD/quiz'
    },
    {
        name: 'BK - Gene Technology (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_GeneTech/quiz'
    },
    {
        name: 'BK - Ho Chi Minh Ideology (2026)',
        url: 'https://github.com/MashXP/BK/tree/master/BK_HCMIdeal/quiz'
    }
];

let questions = [];
let userAnswers = [];
let currentQuestionIndex = 0;
let lastQuestionIndex = -1;
let score = 0;
let answerSelected = false;
let autoMoveTimeout = null;
