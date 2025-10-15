let currentGameType = null;

const sunCards = [
    { name: 'الاكة', symbol: '🂡', value: 11, max: 4 },
    { name: 'العشرة', symbol: '🂪', value: 10, max: 4 },
    { name: 'الشايب', symbol: '🂮', value: 4, max: 4 },
    { name: 'البنت', symbol: '🂭', value: 3, max: 4 },
    { name: 'الولد', symbol: '🂫', value: 2, max: 4 }
];

const hokmCards = [
    { name: 'ولد الحكم', symbol: '🂫', value: 20, max: 1 },
    { name: 'التسعة', symbol: '🂩', value: 14, max: 1 },
    { name: 'الاكة', symbol: '🂡', value: 11, max: 4 },
    { name: 'العشرة', symbol: '🂪', value: 10, max: 4 },
    { name: 'الشايب', symbol: '🂮', value: 4, max: 4 },
    { name: 'البنت', symbol: '🂭', value: 3, max: 4 },
    { name: 'الولد', symbol: '🂬', value: 2, max: 4 }
];

const sunProjects = [
    { name: 'سرا', value: 4 },
    { name: 'خمسين', value: 10 },
    { name: 'مية', value: 20 },
    { name: 'اربع مية', value: 40 }
];

const hokmProjects = [
    { name: 'بلوت', value: 2 },
    { name: 'سرا', value: 2 },
    { name: 'خمسين', value: 5 },
    { name: 'مية', value: 10 }
];

const cardCounts = {};
const projectCounts = {};

function selectGameType(type) {
    currentGameType = type;
    document.getElementById('homeScreen').classList.remove('active');
    document.getElementById('calculatorScreen').classList.add('active');
    document.getElementById('gameTypeTitle').textContent = type === 'sun' ? '☀️ صن' : '👑 حكم';

    setupCalculator();
}

function goBack() {
    document.getElementById('calculatorScreen').classList.remove('active');
    document.getElementById('homeScreen').classList.add('active');
    resetCalculator();
}

function setupCalculator() {
    const cards = currentGameType === 'sun' ? sunCards : hokmCards;
    const projects = currentGameType === 'sun' ? sunProjects : hokmProjects;

    const cardsContainer = document.getElementById('cardsContainer');
    cardsContainer.innerHTML = '';

    cards.forEach((card, index) => {
        cardCounts[index] = 0;

        const cardItem = document.createElement('div');
        cardItem.className = 'card-item';
        cardItem.innerHTML = `
            <span class="card-symbol">${card.symbol}</span>
            <div class="card-name">${card.name}</div>
            <div class="card-value">القيمة: ${card.value}</div>
            <div class="counter">
                <button class="counter-btn" onclick="decrementCard(${index})">-</button>
                <span class="counter-value" id="card-${index}">0</span>
                <button class="counter-btn" onclick="incrementCard(${index})">+</button>
            </div>
        `;
        cardsContainer.appendChild(cardItem);
    });

    const projectsContainer = document.getElementById('projectsContainer');
    projectsContainer.innerHTML = '';

    projects.forEach((project, index) => {
        projectCounts[index] = 0;

        const projectItem = document.createElement('div');
        projectItem.className = 'project-item';
        projectItem.innerHTML = `
            <div class="project-name">${project.name}</div>
            <div class="project-value">القيمة: ${project.value}</div>
            <div class="counter">
                <button class="counter-btn" onclick="decrementProject(${index})">-</button>
                <span class="counter-value" id="project-${index}">0</span>
                <button class="counter-btn" onclick="incrementProject(${index})">+</button>
            </div>
        `;
        projectsContainer.appendChild(projectItem);
    });

    calculateResult();
}

function incrementCard(index) {
    const cards = currentGameType === 'sun' ? sunCards : hokmCards;
    if (cardCounts[index] < cards[index].max) {
        cardCounts[index]++;
        document.getElementById(`card-${index}`).textContent = cardCounts[index];
        calculateResult();
    }
}

function decrementCard(index) {
    if (cardCounts[index] > 0) {
        cardCounts[index]--;
        document.getElementById(`card-${index}`).textContent = cardCounts[index];
        calculateResult();
    }
}

function incrementProject(index) {
    const totalProjects = Object.values(projectCounts).reduce((sum, val) => sum + val, 0);
    if (totalProjects < 4) {
        projectCounts[index]++;
        document.getElementById(`project-${index}`).textContent = projectCounts[index];
        calculateResult();
    }
}

function decrementProject(index) {
    if (projectCounts[index] > 0) {
        projectCounts[index]--;
        document.getElementById(`project-${index}`).textContent = projectCounts[index];
        calculateResult();
    }
}

function roundValue(value) {
    const lastDigit = value % 10;
    if (lastDigit >= 1 && lastDigit <= 4) {
        return Math.floor(value / 10) * 10;
    } else if (lastDigit >= 5 && lastDigit <= 9) {
        return Math.ceil(value / 10) * 10;
    }
    return value;
}

function calculateResult() {
    const isKabout = document.getElementById('kaboutCheckbox').checked;

    if (isKabout) {
        const kaboutValue = currentGameType === 'sun' ? 44 : 25;

        const projects = currentGameType === 'sun' ? sunProjects : hokmProjects;
        let projectsTotal = 0;
        projects.forEach((project, index) => {
            projectsTotal += project.value * projectCounts[index];
        });

        document.getElementById('rawCardValue').textContent = kaboutValue;
        document.getElementById('cardValue').textContent = kaboutValue;
        document.getElementById('projectValue').textContent = projectsTotal;
        document.getElementById('finalResult').textContent = kaboutValue + projectsTotal;
        return;
    }

    const cards = currentGameType === 'sun' ? sunCards : hokmCards;
    let rawTotal = 0;

    cards.forEach((card, index) => {
        rawTotal += card.value * cardCounts[index];
    });

    const roundedTotal = roundValue(rawTotal);

    let processedCardValue;
    if (currentGameType === 'sun') {
        const doubled = roundedTotal * 2;
        processedCardValue = Math.floor(doubled / 10);
    } else {
        processedCardValue = roundedTotal;
    }

    const projects = currentGameType === 'sun' ? sunProjects : hokmProjects;
    let projectsTotal = 0;
    projects.forEach((project, index) => {
        projectsTotal += project.value * projectCounts[index];
    });

    const finalTotal = processedCardValue + projectsTotal;

    document.getElementById('rawCardValue').textContent = rawTotal;
    document.getElementById('cardValue').textContent = processedCardValue;
    document.getElementById('projectValue').textContent = projectsTotal;
    document.getElementById('finalResult').textContent = finalTotal;
}

function resetCalculator() {
    Object.keys(cardCounts).forEach(key => {
        cardCounts[key] = 0;
        const element = document.getElementById(`card-${key}`);
        if (element) element.textContent = '0';
    });

    Object.keys(projectCounts).forEach(key => {
        projectCounts[key] = 0;
        const element = document.getElementById(`project-${key}`);
        if (element) element.textContent = '0';
    });

    document.getElementById('kaboutCheckbox').checked = false;

    calculateResult();
}