// 選擇題。複製一整段 { ... }, 就能新增一題。
// 分數寫成 {分子|分母}，例如 {1|2}，網頁上就會變成上下排列。
// answer 要和 options 裡的其中一個一模一樣。
window.QUESTIONS = [
  { question: "Which side is always opposite the right angle?",
    options: ["opposite", "adjacent", "hypotenuse"], answer: "hypotenuse",
    why: "It is also the longest side." },
  { question: "You know the opposite and the hypotenuse. Which ratio do you use?",
    options: ["sin", "cos", "tan"], answer: "sin",
    why: "SOH: sin = {opposite|hypotenuse}." },
  { question: "What is tan 45°?",
    options: ["0.5", "1", "2"], answer: "1",
    why: "The opposite and adjacent sides are equal." },
  { question: "How do you write the bearing for due east?",
    options: ["90°", "090°", "270°"], answer: "090°",
    why: "A bearing has three digits and turns clockwise from north." },
  { question: "The angle of depression from a cliff to a boat is 25°. What is the angle of elevation from the boat to the top of the cliff?",
    options: ["25°", "65°", "155°"], answer: "25°",
    why: "They are alternate angles between parallel horizontals." },
  { question: "sin 30° = 0.5. Which other angle has a sine of 0.5?",
    options: ["60°", "150°", "210°"], answer: "150°",
    why: "180° − 30° = 150°." },
  { question: "Two sides are 4 cm and 6 cm. The included angle is 30°. What is the area?",
    options: ["6 cm²", "12 cm²", "24 cm²"], answer: "6 cm²",
    why: "{1|2} × 4 × 6 × sin 30° = 6." },
  { question: "You know all three sides and want an angle. There is no right angle. Which rule do you use?",
    options: ["sine rule", "cosine rule", "Pythagoras"], answer: "cosine rule",
    why: "cos A = {b² + c² − a²|2bc}." },
];
