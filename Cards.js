// -----------------------------------------------------------
// Cards.js
// Renders the shape-card list on grade landing pages.
// Depends on SHAPES and getShapeTexture from shapes-data.js.
// -----------------------------------------------------------


/**
 * Placeholder for the future
 * "read the shape name aloud" feature.
 */
function handleVoiceButtonClick(event, shape) {
    event.stopPropagation();

    // A voice reader can be added here later.
}


/**
 * Check whether a lesson has been completed
 * for the specified grade.
 *
 * K4:
 *     k4_coneLessonCompleted
 *
 * Grade 5/6:
 *     grade56_coneLessonCompleted
 */
function isLessonCompleted(slug, grade) {
    const prefix =
        grade === 'grade56'
            ? 'grade56'
            : 'k4';

    return localStorage.getItem(
        `${prefix}_${slug}LessonCompleted`
    ) === 'true';
}


/**
 * Build one shape card.
 */
function buildShapeCard(shape, grade) {
    const card =
        document.createElement('div');

    card.className = 'shape-card';

    card.dataset.slug =
        shape.slug;


    /*
     * Legacy/default lesson URL.
     */
    const lessonPage =
        shape.slug === 'sphere'
            ? 'SphereLesson.html'
            : `Lesson.html?grade=${grade}&shape=${shape.slug}`;


    /*
     * Check completion for BOTH K4 and Grade 5/6.
     */
    const completed =
        isLessonCompleted(
            shape.slug,
            grade
        );


    card.innerHTML = `
        <button
            class="shape-card-header"
            aria-expanded="false"
            type="button"
        >

            <span
                class="shape-card-swatch"
                style="background:${shape.color}"
            ></span>

            <span class="shape-card-name">
                ${shape.name}
            </span>

            <span class="shape-card-status">
                ${
                    completed
                        ? '⭐ Complete'
                        : '☆ Incomplete'
                }
            </span>

        </button>


        <div class="shape-card-actions">

            <a
                class="card-action-button learn-button"
                href="${
                    shape.slug === 'cone' &&
                    grade === 'k4'
                        ? 'ConeLesson.html'

                    : shape.slug === 'cone' &&
                      grade === 'grade56'
                        ? 'ConeLesson56.html'

                    : shape.slug === 'sphere' &&
                      grade === 'k4'
                        ? 'SphereLesson.html'

                    : shape.slug === 'sphere' &&
                      grade === 'grade56'
                        ? 'SphereLesson56.html'

                    : shape.slug === 'cube' &&
                      grade === 'k4'
                        ? 'CubeLesson.html'

                    : shape.slug === 'cube' &&
                      grade === 'grade56'
                        ? 'CubeLesson56.html'

                    : shape.slug === 'cylinder' &&
                      grade === 'k4'
                        ? 'CylinderLesson.html'

                    : shape.slug === 'cylinder' &&
                      grade === 'grade56'
                        ? 'CylinderLesson56.html'

                    : shape.slug === 'pyramid' &&
                      grade === 'k4'
                        ? 'PyramidLesson.html'

                    : shape.slug === 'pyramid' &&
                      grade === 'grade56'
                        ? 'PyramidLesson56.html'

                    : shape.slug === 'prism' &&
                      grade === 'k4'
                        ? 'TriangularPrismLesson.html'

                    : shape.slug === 'prism' &&
                      grade === 'grade56'
                        ? 'TriangularPrismLesson56.html'

                    : lessonPage
                }"
            >
                📖 Start Lesson
            </a>

        </div>
    `;


    /*
     * Expand/collapse card.
     */
    const header =
        card.querySelector(
            '.shape-card-header'
        );


    return card;
}


/**
 * Render all shape cards.
 */
function renderShapeCards(
    containerId,
    grade
) {
    const container =
        document.getElementById(
            containerId
        );


    if (!container) {
        return;
    }


    container.innerHTML = '';


    SHAPES.forEach(
        shape => {

            container.appendChild(
                buildShapeCard(
                    shape,
                    grade
                )
            );

        }
    );
}


/**
 * Count completed lessons
 * for the current grade.
 */
function getCompletedCount(grade) {
    return SHAPES.reduce(
        (count, shape) => {

            return count + (
                isLessonCompleted(
                    shape.slug,
                    grade
                )
                    ? 1
                    : 0
            );

        },
        0
    );
}


/**
 * Update the lesson progress text.
 */
function updateLessonProgress(grade) {

    const progressElement =
        document.getElementById(
            'lessonProgress'
        );


    if (!progressElement) {
        return;
    }


    const completed =
        getCompletedCount(
            grade
        );


    const total =
        SHAPES.length;


    progressElement.textContent =
        `Lesson progress: ${completed} of ${total} lessons completed. ` +
        (
            completed === total
                ? 'All lessons finished — great work!'
                : 'Finish each lesson to earn completion.'
        );
}


/**
 * Render cards when the page loads.
 */
document.addEventListener(
    'DOMContentLoaded',
    () => {

        const grade =
            document.body.dataset.grade ||
            'k4';


        renderShapeCards(
            'shape-card-list',
            grade
        );


        updateLessonProgress(
            grade
        );

    }
);



// -----------------------------------------------------------
// PRE-TEST AND POST-TEST
// -----------------------------------------------------------

document.addEventListener(
    'DOMContentLoaded',
    () => {

        const preTestButton =
            document.getElementById(
                'preTestButton'
            );


        const postTestButton =
            document.getElementById(
                'postTestButton'
            );


        const completeLearningButton =
            document.getElementById(
                'completeLearningButton'
            );


        const assessmentStatus =
            document.getElementById(
                'assessmentStatus'
            );


        const quizModal =
            document.getElementById(
                'quizModal'
            );


        const closeQuizButton =
            document.getElementById(
                'closeQuizButton'
            );


        const quizTitle =
            document.getElementById(
                'quizTitle'
            );


        const questionProgress =
            document.getElementById(
                'questionProgress'
            );


        const questionText =
            document.getElementById(
                'questionText'
            );


        const readQuestionButton =
            document.getElementById(
                'readQuestionButton'
            );


        const answerChoices =
            document.getElementById(
                'answerChoices'
            );


        const quizMessage =
            document.getElementById(
                'quizMessage'
            );


        const nextQuestionButton =
            document.getElementById(
                'nextQuestionButton'
            );


        /*
         * Stop if the assessment UI
         * is not on this page.
         */
        if (
            !preTestButton ||
            !postTestButton ||
            !assessmentStatus ||
            !quizModal ||
            !closeQuizButton ||
            !quizTitle ||
            !questionProgress ||
            !questionText ||
            !answerChoices ||
            !quizMessage ||
            !nextQuestionButton
        ) {
            return;
        }


        /*
         * Determine current grade.
         */
        const grade =
            document.body.dataset.grade ||
            'k4';


        /*
         * ---------------------------------------------------
         * QUESTION SETS
         * ---------------------------------------------------
         */

        const questionSets = {

            k4: {

                pre: [

                    {
                        question:
                            'Which shape looks like a ball?',

                        choices: [
                            'Cube',
                            'Sphere',
                            'Cone'
                        ],

                        correctAnswer:
                            'Sphere'
                    },


                    {
                        question:
                            'Which shape looks like a box?',

                        choices: [
                            'Cube',
                            'Sphere',
                            'Cone'
                        ],

                        correctAnswer:
                            'Cube'
                    },


                    {
                        question:
                            'Which shape looks like an ice cream cone?',

                        choices: [
                            'Cone',
                            'Cube',
                            'Sphere'
                        ],

                        correctAnswer:
                            'Cone'
                    },


                    {
                        question:
                            'Which shape looks like a soup can?',

                        choices: [
                            'Cylinder',
                            'Sphere',
                            'Pyramid'
                        ],

                        correctAnswer:
                            'Cylinder'
                    },


                    {
                        question:
                            'Which shape has a point at the top?',

                        choices: [
                            'Pyramid',
                            'Sphere',
                            'Cylinder'
                        ],

                        correctAnswer:
                            'Pyramid'
                    }

                ],


                post: [

                    {
                        question:
                            'Which shape can roll in every direction?',

                        choices: [
                            'Cube',
                            'Sphere',
                            'Pyramid'
                        ],

                        correctAnswer:
                            'Sphere'
                    },


                    {
                        question:
                            'Which shape has six flat faces?',

                        choices: [
                            'Cube',
                            'Sphere',
                            'Cone'
                        ],

                        correctAnswer:
                            'Cube'
                    },


                    {
                        question:
                            'Which shape has one circular base and one point?',

                        choices: [
                            'Cone',
                            'Cube',
                            'Cylinder'
                        ],

                        correctAnswer:
                            'Cone'
                    },


                    {
                        question:
                            'Which shape has two circular faces?',

                        choices: [
                            'Cylinder',
                            'Sphere',
                            'Pyramid'
                        ],

                        correctAnswer:
                            'Cylinder'
                    },


                    {
                        question:
                            'Which object is shaped like a sphere?',

                        choices: [
                            'Basketball',
                            'Book',
                            'Can'
                        ],

                        correctAnswer:
                            'Basketball'
                    }

                ]

            },


            grade56: {

                pre: [

                    {
                        question:
                            'How many faces does a cube have?',

                        choices: [
                            '4',
                            '6',
                            '8'
                        ],

                        correctAnswer:
                            '6'
                    },


                    {
                        question:
                            'Which shape has two circular faces?',

                        choices: [
                            'Cone',
                            'Cylinder',
                            'Sphere'
                        ],

                        correctAnswer:
                            'Cylinder'
                    },


                    {
                        question:
                            'Which shape has no edges or vertices?',

                        choices: [
                            'Sphere',
                            'Cube',
                            'Pyramid'
                        ],

                        correctAnswer:
                            'Sphere'
                    },


                    {
                        question:
                            'Which shape has one circular base?',

                        choices: [
                            'Cone',
                            'Cube',
                            'Cylinder'
                        ],

                        correctAnswer:
                            'Cone'
                    },


                    {
                        question:
                            'Which measurement is used to find volume?',

                        choices: [
                            'Length × Width × Height',
                            'Length + Width',
                            'Height only'
                        ],

                        correctAnswer:
                            'Length × Width × Height'
                    }

                ],


                post: [

                    {
                        question:
                            'How many vertices does a cube have?',

                        choices: [
                            '6',
                            '8',
                            '12'
                        ],

                        correctAnswer:
                            '8'
                    },


                    {
                        question:
                            'Which shape has two circular faces and one curved surface?',

                        choices: [
                            'Cylinder',
                            'Cone',
                            'Sphere'
                        ],

                        correctAnswer:
                            'Cylinder'
                    },


                    {
                        question:
                            'What is the volume formula for a rectangular prism?',

                        choices: [
                            'Length × Width × Height',
                            'Length + Width + Height',
                            'Length × Width'
                        ],

                        correctAnswer:
                            'Length × Width × Height'
                    },


                    {
                        question:
                            'Which shape has one circular base and one vertex?',

                        choices: [
                            'Cone',
                            'Cylinder',
                            'Sphere'
                        ],

                        correctAnswer:
                            'Cone'
                    },


                    {
                        question:
                            'A 2D pattern that folds into a 3D shape is called what?',

                        choices: [
                            'A net',
                            'A vertex',
                            'A face'
                        ],

                        correctAnswer:
                            'A net'
                    }

                ]

            }

        };


        const selectedQuestionSet =
            questionSets[grade] ||
            questionSets.k4;


        /*
         * ---------------------------------------------------
         * STORAGE
         * ---------------------------------------------------
         */

        const storagePrefix =
            grade === 'grade56'
                ? 'grade56'
                : 'k4';


        let currentTestType = '';

        let currentQuestions = [];

        let currentQuestionIndex = 0;

        let selectedAnswer = '';

        let score = 0;

        let showingResults = false;

        let currentQuestionToRead = '';


        function getStorageKey(name) {

            return `${storagePrefix}_${name}`;

        }


        /*
         * ---------------------------------------------------
         * ASSESSMENT BUTTON STATE
         * ---------------------------------------------------
         */

        function updateCompleteLearningButton(
            preTestCompleted,
            learningCompleted
        ) {

            if (!completeLearningButton) {
                return;
            }


            if (learningCompleted) {

                completeLearningButton.textContent =
                    '✅ Lessons Completed';

                completeLearningButton.disabled =
                    true;

                return;
            }


            completeLearningButton.textContent =
                'I Finished the Lessons';


            completeLearningButton.disabled =
                !preTestCompleted;

        }


        function updateAssessmentSection() {

            const preTestCompleted =
                localStorage.getItem(
                    getStorageKey(
                        'preTestCompleted'
                    )
                ) === 'true';


            const learningCompleted =
                localStorage.getItem(
                    getStorageKey(
                        'learningCompleted'
                    )
                ) === 'true';


            const postTestCompleted =
                localStorage.getItem(
                    getStorageKey(
                        'postTestCompleted'
                    )
                ) === 'true';


            updateCompleteLearningButton(
                preTestCompleted,
                learningCompleted
            );


            /*
             * PRE-TEST NOT COMPLETED
             */
            if (!preTestCompleted) {

                preTestButton.disabled =
                    false;

                preTestButton.textContent =
                    '📝 Start Pre-Test';


                postTestButton.disabled =
                    true;

                postTestButton.textContent =
                    '🔒 Post-Test Locked';


                assessmentStatus.textContent =
                    'Complete the pre-test before starting.';

                return;
            }


            /*
             * PRE-TEST COMPLETED
             */
            preTestButton.disabled =
                false;

            preTestButton.textContent =
                '✅ Pre-Test Completed';


            /*
             * LEARNING NOT COMPLETED
             */
            if (!learningCompleted) {

                postTestButton.disabled =
                    true;

                postTestButton.textContent =
                    '🔒 Post-Test Locked';


                assessmentStatus.textContent =
                    'Continue with the lessons and AR activities.';

                return;
            }


            /*
             * LEARNING COMPLETED,
             * POST-TEST NOT COMPLETED
             */
            if (!postTestCompleted) {

                postTestButton.disabled =
                    false;

                postTestButton.textContent =
                    '📈 Start Post-Test';


                assessmentStatus.textContent =
                    'You completed the learning activities. Take the post-test!';

                return;
            }


            /*
             * EVERYTHING COMPLETED
             */
            postTestButton.disabled =
                false;

            postTestButton.textContent =
                '✅ Post-Test Completed';


            const preScore =
                localStorage.getItem(
                    getStorageKey(
                        'preTestScore'
                    )
                );


            const postScore =
                localStorage.getItem(
                    getStorageKey(
                        'postTestScore'
                    )
                );


            assessmentStatus.textContent =
                `Pre-test: ${preScore}/${selectedQuestionSet.pre.length} | ` +
                `Post-test: ${postScore}/${selectedQuestionSet.post.length}`;

        }


        /*
         * ---------------------------------------------------
         * START TEST
         * ---------------------------------------------------
         */

        function startTest(testType) {

            currentTestType =
                testType;


            currentQuestions =
                testType === 'pre'
                    ? selectedQuestionSet.pre
                    : selectedQuestionSet.post;


            currentQuestionIndex =
                0;


            selectedAnswer =
                '';


            score =
                0;


            showingResults =
                false;


            quizTitle.textContent =
                testType === 'pre'
                    ? 'Pre-Test'
                    : 'Post-Test';


            quizModal.classList.remove(
                'hidden'
            );


            showQuestion();

        }


        /*
         * ---------------------------------------------------
         * SHOW QUESTION
         * ---------------------------------------------------
         */

        function showQuestion() {

            const currentQuestion =
                currentQuestions[
                    currentQuestionIndex
                ];


            showingResults =
                false;


            selectedAnswer =
                '';


            questionProgress.textContent =
                `Question ${
                    currentQuestionIndex + 1
                } of ${
                    currentQuestions.length
                }`;


            questionText.textContent =
                currentQuestion.question;


            currentQuestionToRead =
                currentQuestion.question;


            answerChoices.innerHTML =
                '';


            quizMessage.textContent =
                '';


            nextQuestionButton.disabled =
                true;


            nextQuestionButton.textContent =
                currentQuestionIndex ===
                currentQuestions.length - 1
                    ? 'Finish'
                    : 'Next';


            currentQuestion.choices.forEach(
                choice => {

                    const answerButton =
                        document.createElement(
                            'button'
                        );


                    answerButton.type =
                        'button';


                    answerButton.className =
                        'answer-choice';


                    answerButton.textContent =
                        choice;


                    answerButton.addEventListener(
                        'click',
                        () => {

                            selectedAnswer =
                                choice;


                            answerChoices
                                .querySelectorAll(
                                    '.answer-choice'
                                )
                                .forEach(
                                    button => {

                                        button.classList.remove(
                                            'selected'
                                        );

                                    }
                                );


                            answerButton.classList.add(
                                'selected'
                            );


                            nextQuestionButton.disabled =
                                false;

                        }
                    );


                    answerChoices.appendChild(
                        answerButton
                    );

                }
            );

        }


        /*
         * ---------------------------------------------------
         * NEXT QUESTION
         * ---------------------------------------------------
         */

        function handleNextQuestion() {

            if (showingResults) {

                closeQuiz();

                return;

            }


            if (!selectedAnswer) {
                return;
            }


            const currentQuestion =
                currentQuestions[
                    currentQuestionIndex
                ];


            if (
                selectedAnswer ===
                currentQuestion.correctAnswer
            ) {

                score += 1;

            }


            currentQuestionIndex += 1;


            if (
                currentQuestionIndex <
                currentQuestions.length
            ) {

                showQuestion();

            } else {

                showResults();

            }

        }


        /*
         * ---------------------------------------------------
         * SHOW RESULTS
         * ---------------------------------------------------
         */

        function showResults() {

            showingResults =
                true;


            questionProgress.textContent =
                '';


            answerChoices.innerHTML =
                '';


            questionText.textContent =
                currentTestType === 'pre'
                    ? 'Pre-Test Complete!'
                    : 'Post-Test Complete!';


            quizMessage.textContent =
                `You scored ${score} out of ${currentQuestions.length}.`;


            nextQuestionButton.textContent =
                'Continue';


            nextQuestionButton.disabled =
                false;


            if (
                currentTestType ===
                'pre'
            ) {

                localStorage.setItem(
                    getStorageKey(
                        'preTestCompleted'
                    ),
                    'true'
                );


                localStorage.setItem(
                    getStorageKey(
                        'preTestScore'
                    ),
                    String(score)
                );

            } else {

                localStorage.setItem(
                    getStorageKey(
                        'postTestCompleted'
                    ),
                    'true'
                );


                localStorage.setItem(
                    getStorageKey(
                        'postTestScore'
                    ),
                    String(score)
                );

            }


            updateAssessmentSection();

        }


        /*
         * ---------------------------------------------------
         * READ QUESTION
         * ---------------------------------------------------
         */

        function readQuestionAloud() {

            if (!currentQuestionToRead) {
                return;
            }


            window.speechSynthesis.cancel();


            const speech =
                new SpeechSynthesisUtterance(
                    currentQuestionToRead
                );


            const voices =
                window.speechSynthesis.getVoices();


            console.log(
                'Available voices:'
            );


            voices.forEach(
                voice => {

                    console.log(
                        voice.name
                    );

                }
            );


            speech.lang =
                'en-US';


            speech.rate =
                1;


            speech.pitch =
                1.1;


            window.speechSynthesis.speak(
                speech
            );

        }


        /*
         * ---------------------------------------------------
         * CLOSE QUIZ
         * ---------------------------------------------------
         */

        function closeQuiz() {

            quizModal.classList.add(
                'hidden'
            );


            selectedAnswer =
                '';


            showingResults =
                false;

        }


        /*
         * ---------------------------------------------------
         * MARK LEARNING COMPLETE
         * ---------------------------------------------------
         */

        window.markLearningComplete =
            function () {

                const preTestCompleted =
                    localStorage.getItem(
                        getStorageKey(
                            'preTestCompleted'
                        )
                    ) === 'true';


                if (!preTestCompleted) {

                    alert(
                        'Please complete the pre-test first.'
                    );

                    return;

                }


                localStorage.setItem(
                    getStorageKey(
                        'learningCompleted'
                    ),
                    'true'
                );


                updateAssessmentSection();

            };


        /*
         * ---------------------------------------------------
         * BUTTON EVENTS
         * ---------------------------------------------------
         */

        preTestButton.addEventListener(
            'click',
            () => {

                startTest(
                    'pre'
                );

            }
        );


        postTestButton.addEventListener(
            'click',
            () => {

                if (
                    !postTestButton.disabled
                ) {

                    startTest(
                        'post'
                    );

                }

            }
        );


        if (readQuestionButton) {

            readQuestionButton.addEventListener(
                'click',
                readQuestionAloud
            );

        }


        if (completeLearningButton) {

            completeLearningButton.addEventListener(
                'click',
                () => {

                    window.markLearningComplete();

                }
            );

        }


        closeQuizButton.addEventListener(
            'click',
            closeQuiz
        );


        nextQuestionButton.addEventListener(
            'click',
            handleNextQuestion
        );


        quizModal.addEventListener(
            'click',
            event => {

                if (
                    event.target ===
                    quizModal
                ) {

                    closeQuiz();

                }

            }
        );


        /*
         * ---------------------------------------------------
         * RESET ASSESSMENT PROGRESS
         *
         * Run this in the browser console
         * when you want to reset the tests.
         * ---------------------------------------------------
         */

        window.resetAssessmentProgress =
            function () {

                localStorage.removeItem(
                    getStorageKey(
                        'preTestCompleted'
                    )
                );


                localStorage.removeItem(
                    getStorageKey(
                        'preTestScore'
                    )
                );


                localStorage.removeItem(
                    getStorageKey(
                        'learningCompleted'
                    )
                );


                localStorage.removeItem(
                    getStorageKey(
                        'postTestCompleted'
                    )
                );


                localStorage.removeItem(
                    getStorageKey(
                        'postTestScore'
                    )
                );


                location.reload();

            };


        /*
         * Initial assessment state.
         */
        updateAssessmentSection();

    }
);