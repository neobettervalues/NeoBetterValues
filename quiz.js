let questionsByCategory = {};
const categoryOrder = [
    "economics",
    "resource_management",
    "culture",
    "authority",
    "nation",
    "foreign",
    "technology",
    "social_control",
    "territorial_organization",
    "philosophical_values",
    "ethical_values",
    "praxis_ideologies"
];

let currentCategoryIndex = 0;
let currentQuestions = {};
let results = {};
let history = [];
let currentNodeId = null;

function getLocalizedQuestionText(node) {
    if (!node) return "";
    const lang = (typeof I18n !== 'undefined') ? I18n.currentLanguage : 'en';
    const defaultLang = (typeof I18n !== 'undefined') ? I18n.defaultLanguage : 'en';

    if (typeof node[lang] === 'string' && node[lang].trim() !== "") {
        return node[lang];
    }
    if (typeof node[defaultLang] === 'string' && node[defaultLang].trim() !== "") {
        return node[defaultLang];
    }
    return node.text || "";
}

function getLocalizedOptionText(opt) {
    if (!opt) return "";
    const lang = (typeof I18n !== 'undefined') ? I18n.currentLanguage : 'en';
    const defaultLang = (typeof I18n !== 'undefined') ? I18n.defaultLanguage : 'en';

    if (typeof opt[lang] === 'string' && opt[lang].trim() !== "") {
        return opt[lang];
    }
    if (typeof opt[defaultLang] === 'string' && opt[defaultLang].trim() !== "") {
        return opt[defaultLang];
    }
    return opt.text || "";
}

function initQuiz() {
    if (typeof questionsData !== 'undefined') {
        questionsByCategory = questionsData;
        startQuizCategory(categoryOrder[currentCategoryIndex]);
        return;
    }

    fetch('questions_tree.json')
        .then(res => res.json())
        .then(data => {
            questionsByCategory = data;
            startQuizCategory(categoryOrder[currentCategoryIndex]);
        })
        .catch(err => {
            console.error("Failed to load questions_tree.json:", err);
            const questionEl = document.getElementById('question');
            if (questionEl) {
                questionEl.innerText = "Error loading question tree. If testing locally, run a local web server (e.g. npx serve or python -m http.server).";
            }
        });
}

function loadCategoryMap(category) {
    currentQuestions = {};
    if (questionsByCategory[category]) {
        questionsByCategory[category].forEach(q => {
            currentQuestions[q.id] = q;
        });
    }
}

function startQuizCategory(category, targetId = null) {
    loadCategoryMap(category);
    const catList = questionsByCategory[category];
    if (!catList || catList.length === 0) return;

    const firstId = targetId || catList[0].id;
    renderNode(currentQuestions[firstId]);
}

function selectOption(nextId) {
    history.push({
        categoryIndex: currentCategoryIndex,
        nodeId: currentNodeId,
        results: { ...results }
    });

    const category = categoryOrder[currentCategoryIndex];
    const node = currentQuestions[nextId];

    if (!node || !node.options) {
        results[category] = nextId;
        currentCategoryIndex++;

        if (currentCategoryIndex < categoryOrder.length) {
            startQuizCategory(categoryOrder[currentCategoryIndex]);
        } else {
            localStorage.setItem('quizResults', JSON.stringify(results));
            window.location.href = 'results.html';
        }
    } else {
        renderNode(node);
    }
}

function renderNode(node) {
    if (!node) return;
    currentNodeId = node.id;

    const questionEl = document.getElementById('question');
    const buttonsDiv = document.getElementById('buttons');
    if (!questionEl || !buttonsDiv) return;

    buttonsDiv.innerHTML = '';
    questionEl.innerText = getLocalizedQuestionText(node);

    if (node.options && node.options.length > 3) {
        buttonsDiv.classList.add('multi-column');
    } else {
        buttonsDiv.classList.remove('multi-column');
    }

    if (node.options) {
        node.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.innerText = getLocalizedOptionText(opt);
            if (opt.color) btn.style.backgroundColor = opt.color;
            btn.onclick = () => selectOption(opt.next);
            buttonsDiv.appendChild(btn);
        });
    }

    updateBackButton();
}

function previousQuestion() {
    if (history.length === 0) {
        window.location.href = 'Instruction.html';
        return;
    }

    const prevState = history.pop();
    currentCategoryIndex = prevState.categoryIndex;
    results = prevState.results;
    loadCategoryMap(categoryOrder[currentCategoryIndex]);
    renderNode(currentQuestions[prevState.nodeId]);
}

function updateBackButton() {
    const backBtn = document.getElementById('back-button');
    if (!backBtn) return;

    if (typeof I18n !== 'undefined') {
        backBtn.innerText = history.length === 0
            ? I18n.t("backToInstructions")
            : I18n.t("prevQuestion");
    } else {
        backBtn.innerText = history.length === 0 ? "Back to Instructions" : "Previous Question";
    }
}

document.addEventListener('DOMContentLoaded', initQuiz);

window.addEventListener('languageChanged', () => {
    if (currentNodeId && currentQuestions[currentNodeId]) {
        renderNode(currentQuestions[currentNodeId]);
    }
    updateBackButton();
});


/* ---- keyboard: 1-9 choose an option, arrows move focus, Backspace goes back ---- */
document.addEventListener('keydown', function (e) {
    const target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
    const buttons = Array.from(document.querySelectorAll('#buttons button'));
    if (!buttons.length) return;
    if (/^[1-9]$/.test(e.key)) {
        const btn = buttons[Number(e.key) - 1];
        if (btn) { e.preventDefault(); btn.click(); }
    } else if (e.key === 'Backspace') {
        e.preventDefault(); previousQuestion();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const i = buttons.indexOf(document.activeElement);
        const next = e.key === 'ArrowDown' ? (i + 1) % buttons.length : (i <= 0 ? buttons.length - 1 : i - 1);
        buttons[next].focus();
    }
});

/* ---- value search: finds values in the current question's category and jumps to one ---- */
function pathToValue(nodeId, valueId, seen = new Set()) {
    const node = currentQuestions[nodeId];
    if (!node || !node.options || seen.has(nodeId)) return null;
    seen.add(nodeId);
    for (const opt of node.options) {
        if (opt.next === valueId) return [opt.next];
        const deeper = pathToValue(opt.next, valueId, seen);
        if (deeper) return [opt.next, ...deeper];
    }
    return null;
}

function jumpToValue(valueId) {
    const steps = pathToValue(currentNodeId, valueId);
    if (!steps) return;
    steps.forEach(step => selectOption(step));
}

function renderValueSearch() {
    const box = document.getElementById('value-search');
    const out = document.getElementById('value-results');
    if (!box || !out) return;
    out.innerHTML = '';
    const q = box.value.trim().toLowerCase();
    if (q.length < 2) return;
    const category = categoryOrder[currentCategoryIndex];
    const ids = (categoryValues[category] || []).filter(id => {
        const name = (I18n.getValueName(category, id) || '').toLowerCase();
        return name.includes(q) && pathToValue(currentNodeId, id);
    }).slice(0, 8);
    ids.forEach(id => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'search-result';
        b.innerText = I18n.getValueName(category, id);
        b.onclick = () => { box.value = ''; out.innerHTML = ''; jumpToValue(id); };
        out.appendChild(b);
    });
    if (!ids.length) {
        const none = document.createElement('p');
        none.className = 'search-empty';
        none.innerText = 'No matching value in this question.';
        out.appendChild(none);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('value-search');
    if (box) box.addEventListener('input', renderValueSearch);
});
