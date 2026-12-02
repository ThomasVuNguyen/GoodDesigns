const idea = document.getElementById('app-idea');
const examples = [
    idea.textContent, 'recipe box', 'word puzzle', 'scorekeeper', 'field guide',
    'family calendar', 'pixel art editor', 'garden planner', 'chess clock', 'bird journal',
    'drum machine', 'reading list', 'trip planner', 'drawing pad', 'kitchen timer',
    'trivia game', 'habit tracker', 'music quiz', 'photo diary', 'knitting counter',
];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0;
let timer;

function updateRotation() {
    clearInterval(timer);
    if (!reducedMotion.matches && !document.hidden) {
        timer = setInterval(() => {
            index = (index + 1) % examples.length;
            idea.textContent = examples[index];
        }, 3500);
    }
}

reducedMotion.addEventListener('change', updateRotation);
document.addEventListener('visibilitychange', updateRotation);
updateRotation();
