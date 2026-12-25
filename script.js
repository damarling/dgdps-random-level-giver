const items = [
    {
        image: 'dgdps levels/1.webp',
        text: 'cubetapper by layoutcreator'
    },
    {
        image: 'dgdps levels/2.webp',
        text: 'floor is uneven by truroz'
    },
    {
        image: 'dgdps levels/3.webp',
        text: 'randomlevle by gianmlgt'

    },
    {
        image: 'dgdps levels/4.webp',
        text: 'cozy stroll by volxy'
    },
    {
        image: 'dgdps levels/5.webp',
        text: 'gimme by volxy'
    },
    {
        image: 'dgdps levels/6.webp',
        text: 'too little too late by shinkunonaraku'
    },
    {
        image: 'dgdps levels/7.webp',
        text: 'otak burung by shinkunonaraku'
    }
];

const imgElement = document.getElementById("obama");
const textElement = document.getElementById("obamascousin");
const button = document.getElementById("obamasnephew");

let lastIndex = -1;

button.addEventListener("click", () => {
  let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * items.length);
    } while (randomIndex === lastIndex && items.length > 1);

    lastIndex = randomIndex;
    const selectedItem = items[randomIndex];
    imgElement.src = selectedItem.image;
    textElement.textContent = selectedItem.text;
});