const Users = [
    { password: "216540872", name: "sari", email: "123@gmail.com", color: "white" },
    { password: "216544854", name: "riki", email: "456@gmail.com", color: "beige" }
];
const shop = [
    { text: "מוצר", img: "../imag/0.jpg", category: "קטגוריה", price: "0.0", button: "הוספה לסל" }
]

const Admin = {
    password: "1234",
    name: "Admin",
    email: "adesign@gmail.com",
    phon: "0527605276"
}
const Header = [
    { text: "דף הבית", link: "../index.html", for: ["user"] },
    { text: "גלרית פרויקטים", link: "./galary.html", for: ["user"] },
    { text: "קטלוג", link: "./cards.html", for: ["user"] },
    { text: "הרשאות מנהל", link: "./admin.html", for: ["manager"] },
    { text: "סל קניות", link: "./sal.html.", for: ["manager"] },
    { text: "עיצוב", link: "./design.html", for: ["user"] },
    { text: "כניסת משתמש אחר", link: "./login.html", for: ["manager", "user"] }

]
const galery = [
    { text: "סלון מעוצב בסגנון מודרני", img: "../imag/livingroom.jpg", s: "To contact us" },
    { text: "סלון מעוצב בסגנון מודרני", img: "../imag/ggray.jpg", s: "To contact us" },
    { text: "לובי מגורים בסגנון סטייל", img: "../imag/proom.jpg", s: "To contact us" },
    { text: "חדר מעוצב בסגנון מודרני", img: "../imag/gr.jpg", s: "To contact us" },
    { text: "סלון בעיצוב אלגנטי ועל-זמני", img: "../imag/livinggreen.jpg", s: "To contact us" },
    { text: "חדר מעוצב ילדותי", img: "../imag/roompink.jpg", s: "To contact us" },
    { text: "עיצוב פנים נקי המשרה רוגע ושלווה", img: "../imag/gray.jpg", s: "To contact us" },
    { text: "חלל המאופיין בעיצוב מינימליסטי ומדויק", img: "../imag/gren.jpg", s: "To contact us" },
    { text: "סלון מעוצב קו נקי", img: "../imag/bez.jpg", s: "To contact us" },
    { text: "חדר מעוצב חצי חצי", img: "../imag/blue.jpg", s: "To contact us" },
    { text: "חדר בעיצוב נעים ורגוע", img: "../imag/roomb.jpg", s: "To contact us" },
    { text: "חדר מעוצב בסגנון חקי", img: "../imag/greenroom.jpg", s: "To contact us" }
]

const cards = [
    { id: 1, text: "כורסא בסגנון קלאסי", img: "../imag/1.jpg", category: "ספות", price: "200.0", button: "הוספה לסל", amount: 1 },
    { id: 2, text: "כורסא נוחה ומרשימה", img: "../imag/2.jpg", category: "ספות", price: "200.0", button: "הוספה לסל", amount: 1 },
    { id: 3, text: "מיטה", img: "../imag/3.jpg", category: "מיטות", price: "800.0", button: "הוספה לסל", amount: 1 },
    { id: 4, text: "שידת לילה מעוצבת", img: "../imag/4.jpg", category: "מיטות", price: "150.0", button: "הוספה לסל", amount: 1 },
    { id: 5, text: "כורסא בסגנון מעוצב", img: "../imag/5.jpg", category: "ספות", price: "350.0", button: "הוספה לסל", amount: 1 },
    { id: 6, text: "כורסא תכלת", img: "../imag/6.jpg", category: "ספות", price: "200.0", button: "הוספה לסל", amount: 1 },
    { id: 7, text: "שולחן זוגי", img: "../imag/7.jpg", category: "שולחנות", price: "350.0", button: "הוספה לסל", amount: 1 },
    { id: 8, text: "שולחן ארוך", img: "../imag/8.jpg", category: "שולחנות", price: "300.0", button: "הוספה לסל", amount: 1 },
    { id: 9, text: "שולחן עגול", img: "../imag/9.jpg", category: "שולחנות", price: "300.0", button: "הוספה לסל", amount: 1 },
    { id: 10, text: "כרית נוי", img: "../imag/10.jpg", category: "אביזרי נוי", price: "70.0", button: "הוספה לסל", amount: 1 },
    { id: 11, text: "ספה מעוצבת בקווים רכים ומזמינים", img: "../imag/11.jpg", category: "ספות", price: "1000.0", button: "הוספה לסל", amount: 1 },
    { id: 12, text: "שולחן עגול מעוצב", img: "../imag/12.jpg", category: "שולחנות", price: "350.0", button: "הוספה לסל", amount: 1 },
    { id: 13, text: "ספה בסגנון מודרני", img: "../imag/13.jpg", category: "ספות", price: "1000.0", button: "הוספה לסל", amount: 1 },
    { id: 14, text: "מיטת יחיד", img: "../imag/14.jpg", category: "מיטות", price: "800.0", button: "הוספה לסל", amount: 1 },
    { id: 15, text: "שטיח", img: "../imag/15.jpg", category: "אביזרי נוי", price: "70.0", button: "הוספה לסל", amount: 1 }

]

