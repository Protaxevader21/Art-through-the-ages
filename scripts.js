const quotes = [
    "✨ I dream my painting and I paint my dream. - Vincent van Gogh. ✨",
    "✨ Art is not what you see, but what you make others see. - Edgar Degas. ✨",
    "✨ Creativity takes courage. - Henri Matisse. ✨",
    "✨ Every artist was first an amateur. - Ralph Waldo Emerson. ✨",
    "✨ The purpose of art is washing the dust of daily life off our souls. - Pablo Picasso. ✨",
    "✨ Art enables us to find ourselves and lose ourselves at the same time. - Thomas Merton. ✨",
    "✨ The artist is not a different kind of person, but every person is a different kind of artist. - Eric Gill. ✨",
    "✨ Art is the lie that enables us to realize the truth. - Pablo Picasso. ✨",
    "✨ Art is the only way to run away without leaving home. - Twyla Tharp. ✨",
    "✨ Art is the most beautiful of all lies. - Claude Debussy. ✨"
];

const quoteBox = document.getElementById('quote');
const pick = Math.floor(Math.random() * quotes.length);
quoteBox.textContent = quotes[pick];

const loader = document.getElementById('loader');

setTimeout(() => {
    loader.classList.add('done');
}, 5000);