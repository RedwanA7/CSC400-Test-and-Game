// -----------------------------------------------------------
// Cards.js
// Renders the shape-card list on grade landing pages (K4.html,
// and Grade56.html in the future). Depends on SHAPES /
// getShapeTexture from shapes-data.js.
// -----------------------------------------------------------

/**
 * Placeholder for the future "read the shape name aloud" feature.
 * Intentionally does nothing yet — wiring up a text-to-speech / audio
 * reader is a separate task. Keeping this as its own named function
 * means that future work only has to touch one place.
 */
function handleVoiceButtonClick(event, shape) {
    event.stopPropagation(); // don't let the click also expand/collapse the card
    // TODO: hook up a reader (e.g. SpeechSynthesis or a recorded clip) here.
}

function buildShapeCard(shape, grade) {
    const card = document.createElement('div');
    card.className = 'shape-card';
    card.dataset.slug = shape.slug;

    card.innerHTML = `
        <button class="shape-card-header" aria-expanded="false">
            <span class="shape-card-swatch" style="background:${shape.color}"></span>
            <span class="shape-card-name">${shape.name}</span>
            <span class="voice-button" role="button" tabindex="0" aria-label="Hear the shape name">🔊</span>
            <span class="shape-card-chevron">&#9662;</span>
        </button>
        <div class="shape-card-body">
            <p class="shape-card-hint">Tap below to see ${shape.name.toLowerCase()} up close.</p>
            <div class="shape-card-actions">
                <a class="card-action-button ar-button" href="Explore.html?grade=${grade}&shape=${shape.slug}">
                    View in AR
                </a>
                <a class="card-action-button learn-button" href="Lesson.html?grade=${grade}&shape=${shape.slug}">
                    Learn
                </a>
            </div>
        </div>
    `;

    const header = card.querySelector('.shape-card-header');
    const voiceButton = card.querySelector('.voice-button');

    header.addEventListener('click', () => {
        const isExpanded = card.classList.toggle('expanded');
        header.setAttribute('aria-expanded', String(isExpanded));
    });

    voiceButton.addEventListener('click', (event) => handleVoiceButtonClick(event, shape));
    voiceButton.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleVoiceButtonClick(event, shape);
        }
    });

    return card;
}

function renderShapeCards(containerId, grade) {
    const container = document.getElementById(containerId);
    if (!container) return; // not on a page with a card list

    container.innerHTML = '';
    SHAPES.forEach(shape => {
        container.appendChild(buildShapeCard(shape, grade));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderShapeCards('shape-card-list', document.body.dataset.grade || 'k4');
});

// -----------------------------------------------------------
// PRE-TEST AND POST-TEST
// -----------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    const preTestButton = document.getElementById('preTestButton');
    const postTestButton = document.getElementById('postTestButton');
    const assessmentStatus = document.getElementById('assessmentStatus');

    const quizModal = document.getElementById('quizModal');
    const closeQuizButton = document.getElementById('closeQuizButton');
    const quizTitle = document.getElementById('quizTitle');
    const questionProgress = document.getElementById('questionProgress');
    const questionText = document.getElementById('questionText');
    const answerChoices = document.getElementById('answerChoices');
    const quizMessage = document.getElementById('quizMessage');
    const nextQuestionButton = document.getElementById('nextQuestionButton');

    // Stop here if the assessment HTML is not on this page.
    if (
        !preTestButton ||
        !postTestButton ||
        !assessmentStatus ||
        !quizModal
    ) {
        return;
    }

    const grade = document.body.dataset.grade || 'k4';

    const questionSets = {
        k4: {
            pre: [
                {
                    question: 'Which shape looks like a ball?',
                    choices: ['Cube', 'Sphere', 'Cone'],
                    correctAnswer: 'Sphere'
                },
                {
                    question: 'Which shape looks like a box?',
                    choices: ['Cube', 'Sphere', 'Cone'],
                    correctAnswer: 'Cube'
                },
                {
                    question: 'Which shape looks like an ice cream cone?',
                    choices: ['Cone', 'Cube', 'Sphere'],
                    correctAnswer: 'Cone'
                },
                {
                    question: 'Which shape looks like a soup can?',
                    choices: ['Cylinder', 'Sphere', 'Pyramid'],
                    correctAnswer: 'Cylinder'
                },
                {
                    question: 'Which shape has a point at the top?',
                    choices: ['Pyramid', 'Sphere', 'Cylinder'],
                    correctAnswer: 'Pyramid'
                }
            ],

            post: [
                {
                    question: 'Which shape can roll in every direction?',
                    choices: ['Cube', 'Sphere', 'Pyramid'],
                    correctAnswer: 'Sphere'
                },
                {
                    question: 'Which shape has six flat faces?',
                    choices: ['Cube', 'Sphere', 'Cone'],
                    correctAnswer: 'Cube'
                },
                {
                    question: 'Which shape has one circular base and one point?',
                    choices: ['Cone', 'Cube', 'Cylinder'],
                    correctAnswer: 'Cone'
                },
                {
                    question: 'Which shape has two circular faces?',
                    choices: ['Cylinder', 'Sphere', 'Pyramid'],
                    correctAnswer: 'Cylinder'
                },
                {
                    question: 'Which object is shaped like a sphere?',
                    choices: ['Basketball', 'Book', 'Can'],
                    correctAnswer: 'Basketball'
                }
            ]
        },

        grade56: {
            pre: [
                {
                    question: 'How many faces does a cube have?',
                    choices: ['4', '6', '8'],
                    correctAnswer: '6'
                },
                {
                    question: 'Which shape has two circular faces?',
                    choices: ['Cone', 'Cylinder', 'Sphere'],
                    correctAnswer: 'Cylinder'
                },
                {
                    question: 'Which shape has no edges or vertices?',
                    choices: ['Sphere', 'Cube', 'Pyramid'],
                    correctAnswer: 'Sphere'
                },
                {
                    question: 'Which shape has one circular base?',
                    choices: ['Cone', 'Cube', 'Cylinder'],
                    correctAnswer: 'Cone'
                },
                {
                    question: 'Which measurement is used to find volume?',
                    choices: [
                        'Length × Width × Height',
                        'Length + Width',
                        'Height only'
                    ],
                    correctAnswer: 'Length × Width × Height'
                }
            ],

            post: [
                {
                    question: 'How many vertices does a cube have?',
                    choices: ['6', '8', '12'],
                    correctAnswer: '8'
                },
                {
                    question: 'Which shape has two circular faces and one curved surface?',
                    choices: ['Cylinder', 'Cone', 'Sphere'],
                    correctAnswer: 'Cylinder'
                },
                {
                    question: 'What is the volume of a rectangular prism?',
                    choices: [
                        'Length × Width × Height',
                        'Length + Width + Height',
                        'Length × Width'
                    ],
                    correctAnswer: 'Length × Width × Height'
                },
                {
                    question: 'Which shape has one circular base and one vertex?',
                    choices: ['Cone', 'Cylinder', 'Sphere'],
                    correctAnswer: 'Cone'
                },
                {
                    question: 'A 2D pattern that folds into a 3D shape is called what?',
                    choices: ['A net', 'A vertex', 'A face'],
                    correctAnswer: 'A net'
                }
            ]
        }
    };

    const selectedQuestionSet =
        questionSets[grade] || questionSets.k4;

    const storagePrefix = grade === 'grade56' ? 'grade56' : 'k4';

    let currentTestType = '';
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let selectedAnswer = '';
    let score = 0;
    let showingResults = false;

    function getStorageKey(name) {
        return `${storagePrefix}_${name}`;
    }

    function updateAssessmentSection() {
        const preTestCompleted =
            localStorage.getItem(
                getStorageKey('preTestCompleted')
            ) === 'true';

        const learningCompleted =
            localStorage.getItem(
                getStorageKey('learningCompleted')
            ) === 'true';

        const postTestCompleted =
            localStorage.getItem(
                getStorageKey('postTestCompleted')
            ) === 'true';

        if (!preTestCompleted) {
            preTestButton.disabled = false;
            preTestButton.textContent = '📝 Start Pre-Test';

            postTestButton.disabled = true;
            postTestButton.textContent = '🔒 Post-Test Locked';

            assessmentStatus.textContent =
                'Complete the pre-test before starting.';
            return;
        }

        preTestButton.textContent = '✅ Pre-Test Completed';

        if (!learningCompleted) {
            postTestButton.disabled = true;
            postTestButton.textContent = '🔒 Post-Test Locked';

            assessmentStatus.textContent =
                'Continue with the lessons, AR activities, and games.';
            return;
        }

        if (!postTestCompleted) {
            postTestButton.disabled = false;
            postTestButton.textContent = '📈 Start Post-Test';

            assessmentStatus.textContent =
                'You completed the learning activities. Take the post-test!';
            return;
        }

        postTestButton.disabled = false;
        postTestButton.textContent = '✅ Post-Test Completed';

        const preScore =
            localStorage.getItem(getStorageKey('preTestScore'));

        const postScore =
            localStorage.getItem(getStorageKey('postTestScore'));

        assessmentStatus.textContent =
            `Pre-test: ${preScore}/${selectedQuestionSet.pre.length} | ` +
            `Post-test: ${postScore}/${selectedQuestionSet.post.length}`;
    }

    function startTest(testType) {
        currentTestType = testType;
        currentQuestions =
            testType === 'pre'
                ? selectedQuestionSet.pre
                : selectedQuestionSet.post;

        currentQuestionIndex = 0;
        selectedAnswer = '';
        score = 0;
        showingResults = false;

        quizTitle.textContent =
            testType === 'pre' ? 'Pre-Test' : 'Post-Test';

        quizModal.classList.remove('hidden');
        showQuestion();
    }

    function showQuestion() {
        const currentQuestion =
            currentQuestions[currentQuestionIndex];

        showingResults = false;
        selectedAnswer = '';

        questionProgress.textContent =
            `Question ${currentQuestionIndex + 1} ` +
            `of ${currentQuestions.length}`;

        questionText.textContent = currentQuestion.question;
        answerChoices.innerHTML = '';
        quizMessage.textContent = '';
        nextQuestionButton.disabled = true;

        nextQuestionButton.textContent =
            currentQuestionIndex === currentQuestions.length - 1
                ? 'Finish'
                : 'Next';

        currentQuestion.choices.forEach(choice => {
            const answerButton =
                document.createElement('button');

            answerButton.type = 'button';
            answerButton.className = 'answer-choice';
            answerButton.textContent = choice;

            answerButton.addEventListener('click', () => {
                selectedAnswer = choice;

                answerChoices
                    .querySelectorAll('.answer-choice')
                    .forEach(button => {
                        button.classList.remove('selected');
                    });

                answerButton.classList.add('selected');
                nextQuestionButton.disabled = false;
            });

            answerChoices.appendChild(answerButton);
        });
    }

    function handleNextQuestion() {
        if (showingResults) {
            closeQuiz();
            return;
        }

        if (!selectedAnswer) {
            return;
        }

        const currentQuestion =
            currentQuestions[currentQuestionIndex];

        if (selectedAnswer === currentQuestion.correctAnswer) {
            score += 1;
        }

        currentQuestionIndex += 1;

        if (currentQuestionIndex < currentQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }

    function showResults() {
        showingResults = true;

        questionProgress.textContent = '';
        answerChoices.innerHTML = '';

        questionText.textContent =
            currentTestType === 'pre'
                ? 'Pre-Test Complete!'
                : 'Post-Test Complete!';

        quizMessage.textContent =
            `You scored ${score} out of ${currentQuestions.length}.`;

        nextQuestionButton.textContent = 'Continue';
        nextQuestionButton.disabled = false;

        if (currentTestType === 'pre') {
            localStorage.setItem(
                getStorageKey('preTestCompleted'),
                'true'
            );

            localStorage.setItem(
                getStorageKey('preTestScore'),
                String(score)
            );
        } else {
            localStorage.setItem(
                getStorageKey('postTestCompleted'),
                'true'
            );

            localStorage.setItem(
                getStorageKey('postTestScore'),
                String(score)
            );
        }

        updateAssessmentSection();
    }

    function closeQuiz() {
        quizModal.classList.add('hidden');
        selectedAnswer = '';
        showingResults = false;
    }

    preTestButton.addEventListener('click', () => {
        startTest('pre');
    });

    postTestButton.addEventListener('click', () => {
        if (!postTestButton.disabled) {
            startTest('post');
        }
    });

    closeQuizButton.addEventListener('click', closeQuiz);

    nextQuestionButton.addEventListener(
        'click',
        handleNextQuestion
    );

    quizModal.addEventListener('click', event => {
        if (event.target === quizModal) {
            closeQuiz();
        }
    });

    // Run this after students finish all required lessons and games.
    window.markLearningComplete = function () {
        localStorage.setItem(
            getStorageKey('learningCompleted'),
            'true'
        );

        updateAssessmentSection();
    };

    // Useful while testing.
    window.resetAssessmentProgress = function () {
        localStorage.removeItem(
            getStorageKey('preTestCompleted')
        );

        localStorage.removeItem(
            getStorageKey('preTestScore')
        );

        localStorage.removeItem(
            getStorageKey('learningCompleted')
        );

        localStorage.removeItem(
            getStorageKey('postTestCompleted')
        );

        localStorage.removeItem(
            getStorageKey('postTestScore')
        );

        location.reload();
    };

    updateAssessmentSection();

    document.addEventListener("DOMContentLoaded", () => {
    const preTestButton = document.getElementById("preTestButton");
    const postTestButton = document.getElementById("postTestButton");
    const assessmentStatus = document.getElementById("assessmentStatus");

    const quizModal = document.getElementById("quizModal");
    const closeQuizButton = document.getElementById("closeQuizButton");
    const questionProgress = document.getElementById("questionProgress");
    const quizTitle = document.getElementById("quizTitle");
    const questionText = document.getElementById("questionText");
    const answerChoices = document.getElementById("answerChoices");
    const quizMessage = document.getElementById("quizMessage");
    const nextQuestionButton = document.getElementById("nextQuestionButton");

    // Stop here on pages that do not contain the assessment.
    if (
        !preTestButton ||
        !postTestButton ||
        !quizModal ||
        !questionText ||
        !answerChoices
    ) {
        return;
    }

    const questions = {
        pre: [
            {
                question: "What does volume measure?",
                choices: [
                    "The amount of space inside a 3D object",
                    "The distance around a shape",
                    "The amount of space inside a 2D shape",
                    "The height of a shape"
                ],
                answer: 0
            },
            {
                question: "What does area measure?",
                choices: [
                    "The amount of space inside a 2D shape",
                    "The amount of space inside a 3D object",
                    "The length around a shape",
                    "The number of faces on a shape"
                ],
                answer: 0
            },
            {
                question: "Which formula finds the volume of a rectangular prism?",
                choices: [
                    "Length + width + height",
                    "Length × width × height",
                    "Length × width",
                    "Width × height"
                ],
                answer: 1
            },
            {
                question: "Which shape has 6 square faces?",
                choices: [
                    "Cube",
                    "Cylinder",
                    "Cone",
                    "Sphere"
                ],
                answer: 0
            },
            {
                question: "Which shape has no edges and no vertices?",
                choices: [
                    "Cube",
                    "Cone",
                    "Sphere",
                    "Cylinder"
                ],
                answer: 2
            },
            {
                question: "A rectangular prism is 4 cm long, 3 cm wide, and 2 cm high. What is its volume?",
                choices: [
                    "24 cm³",
                    "12 cm³",
                    "9 cm³",
                    "18 cm³"
                ],
                answer: 0
            },
            {
                question: "Which shape can roll smoothly in every direction?",
                choices: [
                    "Cube",
                    "Sphere",
                    "Rectangular prism",
                    "Pyramid"
                ],
                answer: 1
            },
            {
                question: "How many vertices does a cube have?",
                choices: [
                    "6",
                    "8",
                    "10",
                    "12"
                ],
                answer: 1
            },
            {
                question: "Which shape is most like a soup can?",
                choices: [
                    "Cube",
                    "Cylinder",
                    "Cone",
                    "Sphere"
                ],
                answer: 1
            },
            {
                question: "Which unit is used to measure volume?",
                choices: [
                    "cm",
                    "cm²",
                    "cm³",
                    "degrees"
                ],
                answer: 2
            }
        ],

        post: [
            {
                question: "A rectangular prism is 6 cm long, 4 cm wide, and 5 cm high. What is its volume?",
                choices: [
                    "120 cm³",
                    "30 cm³",
                    "24 cm³",
                    "15 cm³"
                ],
                answer: 0
            },
            {
                question: "A cube has side lengths of 5 cm. What is its volume?",
                choices: [
                    "25 cm³",
                    "75 cm³",
                    "100 cm³",
                    "125 cm³"
                ],
                answer: 3
            },
            {
                question: "Which unit should be used to measure the area of a rectangle?",
                choices: [
                    "cm",
                    "cm²",
                    "cm³",
                    "liters"
                ],
                answer: 1
            },
            {
                question: "Which formula correctly finds the volume of a rectangular prism?",
                choices: [
                    "Length × width × height",
                    "Length + width + height",
                    "Length × width",
                    "Width × height"
                ],
                answer: 0
            },
            {
                question: "Which shape has one curved surface and two circular faces?",
                choices: [
                    "Cone",
                    "Cylinder",
                    "Cube",
                    "Sphere"
                ],
                answer: 1
            },
            {
                question: "Which shape has exactly one vertex?",
                choices: [
                    "Sphere",
                    "Cube",
                    "Cone",
                    "Cylinder"
                ],
                answer: 2
            },
            {
                question: "A storage box measures 10 cm by 3 cm by 2 cm. What is its volume?",
                choices: [
                    "30 cm³",
                    "60 cm³",
                    "15 cm³",
                    "120 cm³"
                ],
                answer: 1
            },
            {
                question: "Prism A has a volume of 48 cubic units. Prism B has a volume of 64 cubic units. Which prism has the greater volume?",
                choices: [
                    "Prism A",
                    "Prism B",
                    "They have the same volume",
                    "There is not enough information"
                ],
                answer: 1
            },
            {
                question: "What happens to the volume if the height of a rectangular prism doubles while its length and width stay the same?",
                choices: [
                    "The volume is cut in half",
                    "The volume stays the same",
                    "The volume doubles",
                    "The volume increases by one unit"
                ],
                answer: 2
            },
            {
                question: "A rectangular prism has a volume of 60 cubic units. Its length is 5 units and its width is 4 units. What is its height?",
                choices: [
                    "2 units",
                    "3 units",
                    "4 units",
                    "5 units"
                ],
                answer: 1
            }
        ]
    };

    let currentTest = "";
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let selectedAnswer = null;
    let score = 0;

    const storagePrefix = "grade56_";

    function updateAssessmentSection() {
        const preCompleted =
            localStorage.getItem(`${storagePrefix}preCompleted`) === "true";

        const learningCompleted =
            localStorage.getItem(`${storagePrefix}learningCompleted`) === "true";

        const postCompleted =
            localStorage.getItem(`${storagePrefix}postCompleted`) === "true";

        if (preCompleted) {
            preTestButton.textContent = "✅ Pre-Test Completed";
        }

        if (learningCompleted) {
            postTestButton.disabled = false;
            postTestButton.textContent = postCompleted
                ? "✅ Post-Test Completed"
                : "📊 Start Post-Test";
        } else {
            postTestButton.disabled = true;
            postTestButton.textContent = "🔒 Post-Test Locked";
        }

        if (!preCompleted) {
            assessmentStatus.textContent =
                "Complete the pre-test before starting.";
        } else if (!learningCompleted) {
            assessmentStatus.textContent =
                "Pre-test completed. Continue with the lessons and AR activities.";
        } else if (!postCompleted) {
            assessmentStatus.textContent =
                "Learning activities completed. You may now take the post-test.";
        } else {
            assessmentStatus.textContent =
                "You completed both assessments.";
        }
    }

    function startTest(testType) {
        currentTest = testType;
        currentQuestions = questions[testType];
        currentQuestionIndex = 0;
        selectedAnswer = null;
        score = 0;

        quizTitle.textContent =
            testType === "pre" ? "Pre-Test" : "Post-Test";

        quizModal.classList.remove("hidden");
        showQuestion();
    }

    function showQuestion() {
        const currentQuestion = currentQuestions[currentQuestionIndex];

        selectedAnswer = null;
        nextQuestionButton.disabled = true;
        quizMessage.textContent = "";

        questionProgress.textContent =
            `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

        questionText.textContent = currentQuestion.question;
        answerChoices.innerHTML = "";

        currentQuestion.choices.forEach((choice, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-choice";
            button.textContent = choice;

            button.addEventListener("click", () => {
                document
                    .querySelectorAll(".answer-choice")
                    .forEach((answerButton) => {
                        answerButton.classList.remove("selected");
                    });

                button.classList.add("selected");
                selectedAnswer = index;
                nextQuestionButton.disabled = false;
            });

            answerChoices.appendChild(button);
        });

        nextQuestionButton.textContent =
            currentQuestionIndex === currentQuestions.length - 1
                ? "Submit Test"
                : "Next";
    }

    function goToNextQuestion() {
        if (selectedAnswer === null) {
            return;
        }

        const currentQuestion = currentQuestions[currentQuestionIndex];

        if (selectedAnswer === currentQuestion.answer) {
            score++;
        }

        currentQuestionIndex++;

        if (currentQuestionIndex < currentQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }

    function showResults() {
        const scoreKey =
            currentTest === "pre" ? "preScore" : "postScore";

        const completedKey =
            currentTest === "pre" ? "preCompleted" : "postCompleted";

        localStorage.setItem(
            `${storagePrefix}${scoreKey}`,
            score.toString()
        );

        localStorage.setItem(
            `${storagePrefix}${completedKey}`,
            "true"
        );

        questionProgress.textContent = "Assessment complete";
        questionText.textContent =
            `You scored ${score} out of ${currentQuestions.length}.`;

        answerChoices.innerHTML = "";

        if (currentTest === "pre") {
            quizMessage.textContent =
                "Your pre-test is complete. Continue with the lessons and AR activities.";
        } else {
            const preScore = Number(
                localStorage.getItem(`${storagePrefix}preScore`) || 0
            );

            const difference = score - preScore;

            quizMessage.textContent =
                difference > 0
                    ? `Your score improved by ${difference} point${difference === 1 ? "" : "s"}.`
                    : "Your post-test is complete.";
        }

        nextQuestionButton.textContent = "Close";
        nextQuestionButton.disabled = false;

        nextQuestionButton.onclick = closeQuiz;

        updateAssessmentSection();
    }

    function closeQuiz() {
        quizModal.classList.add("hidden");

        nextQuestionButton.onclick = goToNextQuestion;
    }

    preTestButton.addEventListener("click", () => {
        startTest("pre");
    });

    postTestButton.addEventListener("click", () => {
        if (!postTestButton.disabled) {
            startTest("post");
        }
    });

    closeQuizButton.addEventListener("click", closeQuiz);

    nextQuestionButton.addEventListener(
        "click",
        goToNextQuestion
    );

    // Call this after students complete the lessons and AR activities.
    window.markLearningComplete = function () {
        localStorage.setItem(
            `${storagePrefix}learningCompleted`,
            "true"
        );

        updateAssessmentSection();
    };

    // Use this in the browser console when you need to restart testing.
    window.resetGrade56Assessment = function () {
        localStorage.removeItem(`${storagePrefix}preCompleted`);
        localStorage.removeItem(`${storagePrefix}preScore`);
        localStorage.removeItem(`${storagePrefix}learningCompleted`);
        localStorage.removeItem(`${storagePrefix}postCompleted`);
        localStorage.removeItem(`${storagePrefix}postScore`);

        updateAssessmentSection();

        console.log("Grades 5-6 assessment progress was reset.");
    };

    updateAssessmentSection();
});
});