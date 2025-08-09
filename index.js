//Random Quote generator//

const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don't let yesterday take up too much of today.",
  "It's not whether you get knocked down, it's whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Success is not in what you have, but who you are.",
  "The harder you work for something, the greater you'll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don't watch the clock; do what it does. Keep going.",
  "Great things never come from comfort zones.",
  "Push yourself, because no one else is going to do it for you.",
  "Your limitation—it's only your imagination.",
  "Sometimes later becomes never. Do it now.",
  "Little things make big days.",
  "It’s going to be hard, but hard does not mean impossible.",
  "Don’t wait for opportunity. Create it.",
  "The key to success is to focus on goals, not obstacles.",
  "Wake up with determination. Go to bed with satisfaction.",
  "Do something today that your future self will thank you for.",
  "Small progress is still progress.",
  "Doubt kills more dreams than failure ever will.",
  "Work hard in silence, let your success be your noise.",
  "Don’t be afraid to give up the good to go for the great.",
  "I find that the harder I work, the more luck I seem to have.",
  "The way to get started is to quit talking and begin doing.",
  "Don't be pushed around by the fears in your mind.",
  "Your time is limited, so don't waste it living someone else's life.",
  "Act as if what you do makes a difference. It does.",
  "Opportunities don't happen. You create them.",
  "Success usually comes to those who are too busy to be looking for it.",
  "I never dreamed about success. I worked for it.",
  "Do what you can with all you have, wherever you are.",
  "Either you run the day or the day runs you.",
  "Don’t count the days, make the days count.",
  "Quality is not an act, it is a habit.",
  "The secret of getting ahead is getting started.",
  "The future depends on what you do today.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Perseverance is not a long race; it’s many short races one after the other.",
  "Fall seven times and stand up eight."
];


const quote = document.querySelector(".quote")

const qtnBtn = document.querySelector("#qtn-btn")

qtnBtn.addEventListener("click",() => {

quote.textContent = quotes[Math.floor(Math.random() * quotes.length)]

})