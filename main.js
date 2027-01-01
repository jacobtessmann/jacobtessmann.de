const slides = document.querySelectorAll('.slideshow figure');
let current = 0;
let timer;

function next() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

function restart() {
  clearInterval(timer);
  timer = setInterval(next, 1000);
}

document.querySelector('.slideshow').addEventListener('click', () => { next(); restart(); });
restart();

const cv = document.getElementById('cv');

document.getElementById('cv-toggle').addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  cv.hidden = !cv.hidden;
});

document.addEventListener('click', (e) => {
  if (!cv.contains(e.target)) cv.hidden = true;
});

const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
  acceptNode: (n) =>
    n.parentElement.closest('a, .muted, script') || !/[\p{L}\p{N}]/u.test(n.textContent)
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT,
});
const textNodes = [];
while (walker.nextNode()) textNodes.push(walker.currentNode);

textNodes.forEach((node) => {
  const frag = document.createDocumentFragment();
  node.textContent.split(/(\s+)/).forEach((part) => {
    if (/[\p{L}\p{N}]/u.test(part)) {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = part;
      frag.appendChild(span);
    } else if (part) {
      frag.appendChild(document.createTextNode(part));
    }
  });
  node.replaceWith(frag);
});
