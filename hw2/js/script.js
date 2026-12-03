// ===== הגדרות =====
const currentYear = new Date().getFullYear(); // השנה הנוכחית, מחושבת אוטומטית
const ageLimit = 30;

// חישוב גיל: השנה הנוכחית פחות שנת הלידה
function getAge(singer) {
  return currentYear - singer.year;
}

// ===== פונקציה 1: יצירת כרטיס לזמר אחד =====
function createCard(singer, container) {
  // א. אלמנט article
  const article = document.createElement("article");

  // ב. כותרת H2 עם שם הזמר
  const title = document.createElement("h2");
  title.textContent = singer.name.trim();

  // ד. תמונה: המקור מהמערך, alt הוא שם הזמר, גודל 200x200
  const img = document.createElement("img");
  img.src = singer.pic;
  img.alt = singer.name.trim();
  img.width = 200;
  img.height = 200;

  // ג. פסקה עם תיאור קורות החיים
  const description = document.createElement("p");
  description.textContent = singer.descripsion.trim();

  article.appendChild(title);
  article.appendChild(img);
  article.appendChild(description);

  // ה. הוספת ה-article שנוצר לאזור הכרטיסיות
  container.appendChild(article);
}

// ===== פונקציה 2: הצגת רשימת כרטיסים =====
function displayCards(list) {
  // א. קבלת האלמנט מה-HTML שאליו יוכנסו הכרטיסיות
  const section = document.getElementById("cards");

  // ב. ניקוי התוכן הקיים
  section.innerHTML = "";

  if (list.length === 0) {
    const message = document.createElement("p");
    message.className = "empty";
    message.textContent = "אין זמרים שמתאימים לסינון הזה";
    section.appendChild(message);
  }

  // ג. מעבר על כל הזמרים ויצירת כרטיס לכל אחד
  list.forEach((singer) => createCard(singer, section));

  document.getElementById("status").textContent = "מוצגים " + list.length + " מתוך " + singers.length;
}

// ===== פונקציות הסינון, אחת לכל כפתור =====

// א. כל הזמרים, בלי סינון
function showAll() {
  displayCards(singers);
}

// ב. זמרות בלבד
function showFemale() {
  const result = singers.filter((s) => s.gentar === "female");
  displayCards(result);
}

// ג. זמרים בלבד
function showMale() {
  const result = singers.filter((s) => s.gentar === "male");
  displayCards(result);
}

// ד. מתחת לגיל 30, סינון לפי גיל בלבד
function showUnder30() {
  const result = singers.filter((s) => getAge(s) < ageLimit);
  displayCards(result);
}

// ה. סינון כפול: זמרות מתחת לגיל 30
function showFemaleUnder30() {
  const result = singers.filter((s) => s.gentar === "female" && getAge(s) < ageLimit);
  displayCards(result);
}

// ו. סינון כפול: זמרים מתחת לגיל 30
function showMaleUnder30() {
  const result = singers.filter((s) => s.gentar === "male" && getAge(s) < ageLimit);
  displayCards(result);
}

// ===== חיבור הכפתורים לפונקציות =====

// מסמן את הכפתור שנלחץ כפעיל
function setActive(button) {
  document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
  button.classList.add("active");
}

// מחבר כפתור לפונקציית הסינון שלו
function connectButton(buttonId, filterFunction) {
  const button = document.getElementById(buttonId);
  button.addEventListener("click", () => {
    setActive(button);
    filterFunction();
  });
}

connectButton("btnAll", showAll);
connectButton("btnFemale", showFemale);
connectButton("btnMale", showMale);
connectButton("btnUnder30", showUnder30);
connectButton("btnFemaleUnder30", showFemaleUnder30);
connectButton("btnMaleUnder30", showMaleUnder30);

// בטעינת הדף מציגים את כל הזמרים
setActive(document.getElementById("btnAll"));
showAll();
