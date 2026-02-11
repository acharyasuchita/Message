"use strict";

// Elements
const question = document.querySelector("h1");
const yesBtn = document.querySelector(".yes");
const noBtn = document.querySelector(".no");
const image = document.querySelector(".cat");
const btnContainer = document.querySelector(".btnrelated");

// GIF list
const tontonGifs = [
  "https://media.tenor.com/TUVAE2M_wz4AAAAi/chubby-tonton.gif",
  "https://media.tenor.com/pZk_U5JVWzUAAAAi/tonton-friends-tonton.gif",
  "https://media.tenor.com/Jkha__Yjf0oAAAAi/sad-depression.gif",
  "https://media.tenor.com/U0OPHZokzkUAAAAi/what-seriously.gif",
  "https://media.tenor.com/WKXMmSk3JJsAAAAi/chubby-tonton.gif",
  "https://media.tenor.com/ZHWV13jliTAAAAAi/chubby-tonton.gif",
];

// Variables
let noCount = 0;
let yesSize = 1;
let noSize = 1;

// YES button
yesBtn.addEventListener("click", () => {
  question.innerHTML = "Yay! I Love You!! 💗💗";
  image.src =
    "https://media.tenor.com/ACi1vdjNbpIAAAAi/%EC%9C%A0%ED%83%80-%ED%86%A4%ED%86%A4%ED%94%84%EB%A0%8C%EC%A6%88.gif";
  btnContainer.style.display = "none";
});

// NO button
noBtn.addEventListener("click", () => {
  noCount++;

  // Change image
  image.src = tontonGifs[Math.min(noCount, tontonGifs.length - 1)];

  // Update text
  noBtn.innerHTML = getNoMessage(noCount);

  // Resize buttons
  yesSize *= 1.2;
  noSize *= 0.9;

  yesBtn.style.transform = `scale(${yesSize})`;
  noBtn.style.transform = `scale(${noSize})`;
});

// Messages
function getNoMessage(count) {
  const messages = [
    "No 😔",
    "Are you sure? 🥺",
    "Pookie please 🥹",
    "Don't do this to me 😭",
    "You're breaking my heart 💔",
    "I'm gonna cry... 😭💔",
  ];
  return messages[Math.min(count, messages.length - 1)];
}
