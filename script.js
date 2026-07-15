const lessons = [
    {
        id: 1,
        title: "Media and Information Literacy (MIL)",
        subject: "MIL",
        content: `
            <h3>What is Media and Information Literacy?</h3>
            <p>MIL is the ability to access, analyze, evaluate, and create media and information.</p>

            <h4>Key Components:</h4>
            <ul>
                <li>Understanding different types of media (social media, news, advertisements)</li>
                <li>Identifying fake news and misinformation</li>
                <li>Responsible use of digital platforms</li>
                <li>Copyright and intellectual property</li>
            </ul>

            <p><strong>Why it matters:</strong> In the digital age, MIL helps you become a critical thinker and responsible digital citizen.</p>
        `,
        quiz: [
            {
                question: "What does MIL primarily teach you to do with media and information?",
                options: ["Ignore it completely", "Access, analyze, evaluate, and create it", "Only consume entertainment", "Memorize news headlines"],
                answer: 1
            },
            {
                question: "Which of these is a key component of MIL?",
                options: ["Identifying fake news and misinformation", "Avoiding all technology", "Deleting social media accounts", "Watching more TV"],
                answer: 0
            },
            {
                question: "Why does MIL matter in the digital age?",
                options: ["It has no real-world use", "It helps you become a critical thinker and responsible digital citizen", "It's only for journalists", "It replaces the need for other subjects"],
                answer: 1
            }
        ]
    },
    {
        id: 2,
        title: "Contemporary Arts",
        subject: "Contemporary Arts",
        content: `
            <h3>What is Contemporary Art?</h3>
            <p>Contemporary Art refers to art produced from the 1960s to the present day.</p>

            <h4>Characteristics:</h4>
            <ul>
                <li>Uses new materials and technology</li>
                <li>Focuses on current issues (environment, identity, politics)</li>
                <li>Interactive and conceptual</li>
                <li>Blurs the line between art and everyday life</li>
            </ul>

            <p>Famous examples: Digital art, installation art, performance art.</p>
        `,
        quiz: [
            {
                question: "Contemporary Art generally refers to art made from which period onward?",
                options: ["The Renaissance", "The 1960s to the present", "Ancient Greece", "The Middle Ages"],
                answer: 1
            },
            {
                question: "Which is a characteristic of Contemporary Art?",
                options: ["Strictly follows classical rules", "Focuses on current issues like identity and politics", "Never uses technology", "Only uses oil paint"],
                answer: 1
            },
            {
                question: "Which of these is an example of Contemporary Art?",
                options: ["Cave paintings", "Installation art", "Hieroglyphics", "Medieval tapestries"],
                answer: 1
            }
        ]
    },
    {
        id: 3,
        title: "Introduction to Philosophy",
        subject: "Philosophy",
        content: `
            <h3>What is Philosophy?</h3>
            <p>Philosophy is the study of fundamental questions about existence, knowledge, values, reason, and language.</p>

            <h4>Big Questions in Philosophy:</h4>
            <ul>
                <li>What is the meaning of life?</li>
                <li>What is truth?</li>
                <li>Is there free will?</li>
                <li>What is good and evil?</li>
            </ul>

            <p>Famous philosophers: Socrates, Plato, Aristotle, Descartes.</p>
        `,
        quiz: [
            {
                question: "Philosophy is best described as the study of:",
                options: ["Fundamental questions about existence, knowledge, and values", "Only ancient history", "Chemical reactions", "Sports statistics"],
                answer: 0
            },
            {
                question: "Which of these is a 'big question' in philosophy?",
                options: ["What time does school start?", "Is there free will?", "What is the capital of France?", "How many planets are there?"],
                answer: 1
            },
            {
                question: "Which of these is a famous philosopher?",
                options: ["Isaac Newton", "Socrates", "Albert Einstein", "Charles Darwin"],
                answer: 1
            }
        ]
    },
    {
        id: 4,
        title: "Earth and Life Science",
        subject: "Earth and Life Science",
        content: `
            <h3>Earth and Life Science Overview</h3>
            <p>This subject studies the Earth, its processes, and living organisms.</p>

            <h4>Key Topics:</h4>
            <ul>
                <li>Origin and structure of the Earth</li>
                <li>Plate tectonics and natural disasters</li>
                <li>Evolution and biodiversity</li>
                <li>Ecosystems and environmental issues</li>
                <li>Climate change and sustainability</li>
            </ul>

            <p>It helps us understand our planet and how to protect it.</p>
        `,
        quiz: [
            {
                question: "Earth and Life Science mainly studies:",
                options: ["The Earth's processes and living organisms", "Only outer space", "Human history", "Foreign languages"],
                answer: 0
            },
            {
                question: "Which topic is covered in this subject?",
                options: ["Plate tectonics and natural disasters", "Ancient Roman law", "Musical theory", "Computer programming"],
                answer: 0
            },
            {
                question: "Understanding this subject helps us to:",
                options: ["Ignore environmental issues", "Understand our planet and how to protect it", "Avoid science entirely", "Only memorize dates"],
                answer: 1
            }
        ]
    },
    {
        id: 5,
        title: "Types and Forms of Media",
        subject: "MIL",
        content: `
            <h3>Understanding Media Types</h3>
            <p>Media can be grouped into three broad types based on how information is produced and shared.</p>

            <h4>Main Types:</h4>
            <ul>
                <li><strong>Print Media</strong> — newspapers, magazines, books, brochures</li>
                <li><strong>Broadcast Media</strong> — television, radio</li>
                <li><strong>New/Digital Media</strong> — social media, websites, podcasts, streaming platforms</li>
            </ul>

            <h4>Why the Distinction Matters:</h4>
            <p>Each type has different levels of editorial control, speed, and reach — which affects how reliable and how quickly information travels.</p>
        `,
        quiz: [
            {
                question: "Which of these is an example of broadcast media?",
                options: ["A newspaper", "Television", "A textbook", "A pamphlet"],
                answer: 1
            },
            {
                question: "Social media and podcasts fall under which category?",
                options: ["Print media", "Broadcast media", "New/digital media", "None of these"],
                answer: 2
            },
            {
                question: "Why does the distinction between media types matter?",
                options: ["It doesn't matter at all", "It affects editorial control, speed, and reach of information", "Only print media is trustworthy", "Digital media has no reach"],
                answer: 1
            }
        ]
    },
    {
        id: 6,
        title: "Legal, Ethical, and Societal Issues in Media",
        subject: "MIL",
        content: `
            <h3>Navigating Media Responsibly</h3>
            <p>Using and creating media comes with legal and ethical responsibilities.</p>

            <h4>Key Issues:</h4>
            <ul>
                <li><strong>Copyright infringement</strong> — using others' work without permission</li>
                <li><strong>Cyberbullying and online harassment</strong></li>
                <li><strong>Privacy violations</strong> — sharing personal data without consent</li>
                <li><strong>Netiquette</strong> — proper behavior when communicating online</li>
            </ul>

            <p><strong>Takeaway:</strong> Being a responsible media user means respecting others' rights and thinking critically before sharing.</p>
        `,
        quiz: [
            {
                question: "Using someone else's work without permission is called:",
                options: ["Netiquette", "Copyright infringement", "Broadcasting", "Fact-checking"],
                answer: 1
            },
            {
                question: "'Netiquette' refers to:",
                options: ["A type of network cable", "Proper behavior when communicating online", "A legal document", "A media company"],
                answer: 1
            },
            {
                question: "Which of these is an ethical issue in media use?",
                options: ["Reading a printed book", "Cyberbullying and online harassment", "Watching the news", "Listening to the radio"],
                answer: 1
            }
        ]
    },
    {
        id: 7,
        title: "Elements and Principles of Contemporary Art",
        subject: "Contemporary Arts",
        content: `
            <h3>Building Blocks of Contemporary Art</h3>
            <p>Even conceptual and experimental art relies on foundational elements and principles.</p>

            <h4>Elements:</h4>
            <ul>
                <li>Line, shape, color, texture, space</li>
            </ul>

            <h4>Principles:</h4>
            <ul>
                <li>Balance, contrast, emphasis, movement, unity</li>
            </ul>

            <p>Contemporary artists often intentionally break these principles to provoke thought or challenge tradition.</p>
        `,
        quiz: [
            {
                question: "Which of the following is an element of art?",
                options: ["Balance", "Color", "Emphasis", "Unity"],
                answer: 1
            },
            {
                question: "Which is a principle of art, not an element?",
                options: ["Texture", "Line", "Contrast", "Shape"],
                answer: 2
            },
            {
                question: "Why do contemporary artists sometimes break art principles?",
                options: ["By accident", "To provoke thought or challenge tradition", "Because they don't know the rules", "It's required by law"],
                answer: 1
            }
        ]
    },
    {
        id: 8,
        title: "Popular Contemporary Art Forms",
        subject: "Contemporary Arts",
        content: `
            <h3>Exploring Art Forms</h3>
            <p>Contemporary art expresses itself through many different forms, often blending disciplines.</p>

            <h4>Common Forms:</h4>
            <ul>
                <li><strong>Installation Art</strong> — immersive, three-dimensional works built for a specific space</li>
                <li><strong>Performance Art</strong> — art expressed through live action by the artist's body</li>
                <li><strong>Digital Art</strong> — created or presented using digital technology</li>
                <li><strong>Mixed Media</strong> — combining multiple materials or techniques in one piece</li>
            </ul>
        `,
        quiz: [
            {
                question: "An immersive, three-dimensional artwork built for a specific space is called:",
                options: ["Performance art", "Installation art", "Print art", "Sculpture only"],
                answer: 1
            },
            {
                question: "Art expressed through live action by the artist's body is called:",
                options: ["Digital art", "Mixed media", "Performance art", "Installation art"],
                answer: 2
            },
            {
                question: "Combining multiple materials or techniques in a single piece is known as:",
                options: ["Mixed media", "Broadcast media", "Print media", "New media"],
                answer: 0
            }
        ]
    },
    {
        id: 9,
        title: "Branches of Philosophy",
        subject: "Philosophy",
        content: `
            <h3>The Major Branches</h3>
            <p>Philosophy is divided into branches, each tackling a different kind of fundamental question.</p>

            <h4>Branches:</h4>
            <ul>
                <li><strong>Metaphysics</strong> — the nature of reality and existence</li>
                <li><strong>Epistemology</strong> — the nature of knowledge and belief</li>
                <li><strong>Ethics</strong> — questions of right and wrong</li>
                <li><strong>Logic</strong> — the structure of valid reasoning</li>
            </ul>
        `,
        quiz: [
            {
                question: "The branch of philosophy that studies the nature of reality is:",
                options: ["Ethics", "Metaphysics", "Logic", "Epistemology"],
                answer: 1
            },
            {
                question: "Epistemology is primarily concerned with:",
                options: ["Right and wrong", "The structure of valid arguments", "The nature of knowledge and belief", "Political systems"],
                answer: 2
            },
            {
                question: "Questions about what is morally right or wrong belong to:",
                options: ["Logic", "Ethics", "Metaphysics", "Epistemology"],
                answer: 1
            }
        ]
    },
    {
        id: 10,
        title: "Methods of Philosophizing",
        subject: "Philosophy",
        content: `
            <h3>How Philosophers Think</h3>
            <p>Philosophers use structured methods to examine ideas critically rather than accepting them at face value.</p>

            <h4>Common Methods:</h4>
            <ul>
                <li><strong>Socratic Method</strong> — asking a series of probing questions to expose contradictions</li>
                <li><strong>Logical Argumentation</strong> — building conclusions from clear premises</li>
                <li><strong>Phenomenological Approach</strong> — examining experiences as they are directly perceived</li>
            </ul>

            <p>These methods train the mind to question assumptions and think more clearly.</p>
        `,
        quiz: [
            {
                question: "Asking probing questions to expose contradictions in someone's beliefs is called:",
                options: ["The Socratic Method", "Logical Argumentation", "The Phenomenological Approach", "Debate Theory"],
                answer: 0
            },
            {
                question: "Building conclusions from clear premises describes:",
                options: ["The Phenomenological Approach", "Logical Argumentation", "The Socratic Method", "Rhetoric"],
                answer: 1
            },
            {
                question: "What is the overall purpose of philosophical methods?",
                options: ["To memorize facts", "To train the mind to question assumptions and think clearly", "To avoid asking questions", "To win arguments only"],
                answer: 1
            }
        ]
    },
    {
        id: 11,
        title: "The Layers of the Atmosphere",
        subject: "Earth and Life Science",
        content: `
            <h3>Earth's Atmosphere</h3>
            <p>The atmosphere is made up of distinct layers, each with different characteristics.</p>

            <h4>The Layers (from lowest to highest):</h4>
            <ul>
                <li><strong>Troposphere</strong> — where weather happens; closest to Earth's surface</li>
                <li><strong>Stratosphere</strong> — contains the ozone layer, which absorbs UV radiation</li>
                <li><strong>Mesosphere</strong> — where most meteors burn up</li>
                <li><strong>Thermosphere</strong> — very high temperatures; contains the auroras</li>
                <li><strong>Exosphere</strong> — outermost layer, transitions into space</li>
            </ul>
        `,
        quiz: [
            {
                question: "Which layer of the atmosphere is closest to Earth's surface and where weather occurs?",
                options: ["Stratosphere", "Troposphere", "Mesosphere", "Exosphere"],
                answer: 1
            },
            {
                question: "The ozone layer, which absorbs UV radiation, is found in the:",
                options: ["Troposphere", "Thermosphere", "Stratosphere", "Exosphere"],
                answer: 2
            },
            {
                question: "Most meteors burn up in which layer?",
                options: ["Mesosphere", "Troposphere", "Exosphere", "Stratosphere"],
                answer: 0
            }
        ]
    },
    {
        id: 12,
        title: "Rocks and Minerals",
        subject: "Earth and Life Science",
        content: `
            <h3>The Building Blocks of the Earth's Crust</h3>
            <p>Rocks are classified into three major types based on how they form.</p>

            <h4>Rock Types:</h4>
            <ul>
                <li><strong>Igneous Rocks</strong> — formed from cooled and solidified magma or lava</li>
                <li><strong>Sedimentary Rocks</strong> — formed from compacted layers of sediment over time</li>
                <li><strong>Metamorphic Rocks</strong> — formed when existing rocks are transformed by heat and pressure</li>
            </ul>

            <p>The continuous transformation between these types is known as the <strong>rock cycle</strong>.</p>
        `,
        quiz: [
            {
                question: "Rocks formed from cooled magma or lava are called:",
                options: ["Sedimentary", "Igneous", "Metamorphic", "Organic"],
                answer: 1
            },
            {
                question: "Rocks formed from compacted layers of sediment are called:",
                options: ["Igneous", "Metamorphic", "Sedimentary", "Volcanic"],
                answer: 2
            },
            {
                question: "The continuous transformation between rock types is called the:",
                options: ["Water cycle", "Carbon cycle", "Rock cycle", "Nitrogen cycle"],
                answer: 2
            }
        ]
    }
];

let activeQuizLessonId = null;

// ---------- Storage helpers ----------
function getCompletedLessons() {
    return JSON.parse(localStorage.getItem('completedLessons')) || [];
}

function setCompletedLessons(list) {
    localStorage.setItem('completedLessons', JSON.stringify(list));
}

function getReviews() {
    return JSON.parse(localStorage.getItem('lessonReviews')) || [];
}

function setReviews(reviews) {
    localStorage.setItem('lessonReviews', JSON.stringify(reviews));
}

// ---------- Ratings ----------
function getAverageRating(lessonTitle) {
    const reviews = getReviews().filter(r => r.lesson === lessonTitle);
    if (reviews.length === 0) return null;
    const total = reviews.reduce((sum, r) => sum + Number(r.rating), 0);
    return { avg: (total / reviews.length).toFixed(1), count: reviews.length };
}

// ---------- Lessons: display, search, filter ----------
function populateSubjectFilter() {
    const select = document.getElementById('subjectFilter');
    const subjects = [...new Set(lessons.map(l => l.subject))];
    select.innerHTML = '<option value="">All Subjects</option>';
    subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        select.appendChild(option);
    });
}

function displayLessons() {
    const container = document.getElementById('lessonsContainer');
    const noResults = document.getElementById('noResults');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const subjectFilter = document.getElementById('subjectFilter').value;
    const completed = getCompletedLessons();

    container.innerHTML = '';

    const filtered = lessons.filter(lesson => {
        const matchesSearch = lesson.title.toLowerCase().includes(searchTerm) ||
                               lesson.subject.toLowerCase().includes(searchTerm);
        const matchesSubject = !subjectFilter || lesson.subject === subjectFilter;
        return matchesSearch && matchesSubject;
    });

    noResults.style.display = filtered.length === 0 ? 'block' : 'none';

    filtered.forEach(lesson => {
        const isComplete = completed.includes(lesson.id);
        const rating = getAverageRating(lesson.title);
        const ratingHtml = rating
            ? `<p class="avg-rating">⭐ ${rating.avg} (${rating.count} review${rating.count > 1 ? 's' : ''})</p>`
            : `<p class="avg-rating no-rating">No reviews yet</p>`;

        const card = document.createElement('div');
        card.className = 'lesson-card' + (isComplete ? ' completed' : '');
        card.setAttribute('data-subject', lesson.subject);
        card.innerHTML = `
            ${isComplete ? '<span class="badge">✅ Completed</span>' : ''}
            <span class="subject-tag" data-subject="${lesson.subject}">${lesson.subject}</span>
            <h3>${lesson.title}</h3>
            ${ratingHtml}
            <button onclick="openLesson(${lesson.id})">Open Lesson</button>
        `;
        container.appendChild(card);
    });
}

function updateProgress() {
    const completed = getCompletedLessons().filter(id => lessons.some(l => l.id === id));
    const total = lessons.length;
    const pct = total === 0 ? 0 : Math.round((completed.length / total) * 100);
    document.getElementById('progressBarInner').style.width = pct + '%';
    document.getElementById('progressText').textContent = `${completed.length} of ${total} lessons completed (${pct}%)`;
}

function openLesson(id) {
    const lesson = lessons.find(l => l.id === id);
    activeQuizLessonId = id;
    document.getElementById('modalTitle').textContent = lesson.title;
    document.getElementById('modalContent').innerHTML = lesson.content;

    const completed = getCompletedLessons();
    const markBtn = document.getElementById('markCompleteBtn');
    markBtn.textContent = completed.includes(id) ? '✅ Completed' : '✅ Mark as Complete';
    markBtn.disabled = completed.includes(id);

    document.getElementById('lessonModal').style.display = 'block';
}

document.querySelector('#lessonModal .close').onclick = function() {
    document.getElementById('lessonModal').style.display = 'none';
};

document.getElementById('closeModalBtn').onclick = function() {
    document.getElementById('lessonModal').style.display = 'none';
};

document.getElementById('markCompleteBtn').onclick = function() {
    if (activeQuizLessonId === null) return;
    const completed = getCompletedLessons();
    if (!completed.includes(activeQuizLessonId)) {
        completed.push(activeQuizLessonId);
        setCompletedLessons(completed);
    }
    this.textContent = '✅ Completed';
    this.disabled = true;
    updateProgress();
    displayLessons();
};

// ---------- Quiz ----------
document.getElementById('startQuizBtn').onclick = function() {
    const lesson = lessons.find(l => l.id === activeQuizLessonId);
    if (!lesson) return;

    document.getElementById('lessonModal').style.display = 'none';
    document.getElementById('quizTitle').textContent = `Self-Test: ${lesson.title}`;
    document.getElementById('quizResult').style.display = 'none';
    document.getElementById('submitQuizBtn').style.display = 'inline-block';

    const body = document.getElementById('quizBody');
    body.innerHTML = lesson.quiz.map((q, qIndex) => `
        <div class="quiz-question">
            <p><strong>${qIndex + 1}. ${q.question}</strong></p>
            ${q.options.map((opt, oIndex) => `
                <label class="quiz-option">
                    <input type="radio" name="q${qIndex}" value="${oIndex}">
                    ${opt}
                </label>
            `).join('')}
        </div>
    `).join('');

    document.getElementById('quizModal').style.display = 'block';
};

document.getElementById('submitQuizBtn').onclick = function() {
    const lesson = lessons.find(l => l.id === activeQuizLessonId);
    if (!lesson) return;

    let score = 0;
    lesson.quiz.forEach((q, qIndex) => {
        const selected = document.querySelector(`input[name="q${qIndex}"]:checked`);
        if (selected && Number(selected.value) === q.answer) {
            score++;
        }
    });

    const total = lesson.quiz.length;
    const resultBox = document.getElementById('quizResult');
    resultBox.style.display = 'block';
    resultBox.innerHTML = `You scored <strong>${score} / ${total}</strong> — ${score === total ? "Perfect! 🎉" : score >= total / 2 ? "Good job, review the parts you missed." : "Review the lesson again and retry the quiz."}`;
    this.style.display = 'none';
};

document.getElementById('quizClose').onclick = function() {
    document.getElementById('quizModal').style.display = 'none';
};

document.getElementById('closeQuizBtn').onclick = function() {
    document.getElementById('quizModal').style.display = 'none';
};

// ---------- Search / filter listeners ----------
document.getElementById('searchInput').addEventListener('input', displayLessons);
document.getElementById('subjectFilter').addEventListener('change', displayLessons);

// ---------- Reviews ----------
function populateLessonDropdown() {
    const select = document.getElementById('lessonSelect');
    const filterSelect = document.getElementById('reviewLessonFilter');
    select.innerHTML = '<option value="">Select Lesson</option>';
    filterSelect.innerHTML = '<option value="">All Lessons</option>';
    lessons.forEach(lesson => {
        const option = document.createElement('option');
        option.value = lesson.title;
        option.textContent = lesson.title;
        select.appendChild(option);

        const filterOption = document.createElement('option');
        filterOption.value = lesson.title;
        filterOption.textContent = lesson.title;
        filterSelect.appendChild(filterOption);
    });
}

function loadReviews() {
    let reviews = getReviews();
    const container = document.getElementById('reviewsContainer');
    const noReviews = document.getElementById('noReviews');
    const lessonFilter = document.getElementById('reviewLessonFilter').value;
    const sortOrder = document.getElementById('reviewSort').value;

    container.innerHTML = '';

    let filtered = lessonFilter ? reviews.filter(r => r.lesson === lessonFilter) : reviews.slice();

    if (sortOrder === 'highest') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortOrder === 'lowest') {
        filtered.sort((a, b) => a.rating - b.rating);
    } else {
        filtered.reverse(); // newest first (most recently added last in array)
    }

    noReviews.style.display = filtered.length === 0 ? 'block' : 'none';

    filtered.forEach(review => {
        const div = document.createElement('div');
        div.className = 'review-card';
        div.innerHTML = `
            <h3>${review.lesson} <span class="star">${'★'.repeat(review.rating)}</span></h3>
            <p><strong>By:</strong> ${review.reviewer}</p>
            <p><strong>What I Learned:</strong> ${review.comment}</p>
            <button class="delete-review-btn" data-id="${review.id}">🗑️ Delete</button>
        `;
        container.appendChild(div);
    });

    document.querySelectorAll('.delete-review-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            let all = getReviews();
            all = all.filter(r => String(r.id) !== id);
            setReviews(all);
            loadReviews();
            displayLessons();
        });
    });
}

document.getElementById('reviewLessonFilter').addEventListener('change', loadReviews);
document.getElementById('reviewSort').addEventListener('change', loadReviews);

document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const newReview = {
        id: Date.now(),
        reviewer: document.getElementById('reviewer').value,
        lesson: document.getElementById('lessonSelect').value,
        rating: Number(document.getElementById('rating').value),
        comment: document.getElementById('comment').value
    };

    let reviews = getReviews();
    reviews.push(newReview);
    setReviews(reviews);

    this.reset();
    loadReviews();
    displayLessons();
    alert('✅ Thank you for your review!');
});

// ---------- Init ----------
populateSubjectFilter();
displayLessons();
populateLessonDropdown();
loadReviews();
updateProgress();