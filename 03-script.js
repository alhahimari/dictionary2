const categories = [
    {
        id: "love",
        name: "مراتب الحب",
        icon: "❤️",
        words: [
            ["الهَوَى", "بداية ميل القلب"],
            ["العَلَاقَة", "تعلّق القلب بالمحبوب"],
            ["الكَلَف", "شدة التعلّق"],
            ["العِشْق", "الحب الشديد"],
            ["الشَّغَف", "وصول الحب إلى شغاف القلب"],
            ["الجَوَى", "احتراق القلب بالشوق"],
            ["التَّيَم", "استيلاء الحب على القلب"],
            ["التَّبْل", "أن يذهب الحب بعقل صاحبه"],
            ["التَّدْلِيه", "ذهاب العقل من شدة الحب"],
            ["الهُيَام", "أقصى درجات الحب والولع"]
        ]
    },
    {
        id: "thirst",
        name: "أسماء العطش",
        icon: "💧",
        words: [
            ["العَطَش", "الحاجة إلى شرب الماء"],
            ["الظَّمَأ", "العطش"],
            ["الصَّدَى", "العطش الشديد"],
            ["الأُوَام", "شدة العطش وحرارته"],
            ["اللَّهَف", "شدة العطش"],
            ["الهُيَام", "شدة العطش"],
            ["الجَوَاد", "من أوصاف العطش في بعض المعاجم"],
            ["السُّعَار", "شدة العطش أو حرارته"],
            ["اللَّظَى", "اللهب، ويُستعمل مجازًا لحرارة العطش"],
            ["الحَرُور", "شدة الحر، ويُرتبط بالعطش"],
            ["الغُلَّة", "حرارة العطش في الحلق"],
            ["اللُّهْبَة", "حرارة العطش"],
            ["الحُرْقَة", "الإحساس بحرارة العطش"],
            ["النَّهَل", "الشرب الأول بعد العطش"],
            ["العَلَل", "الشرب مرة ثانية بعد النهل"]
        ]
    },
    {
        id: "desert",
        name: "أسماء الصحراء",
        icon: "🏜️",
        words: [
            ["الصَّحْرَاء", "الأرض الواسعة قليلة الماء والنبات"],
            ["الفَلَاة", "الأرض الواسعة الخالية"],
            ["المَفَازَة", "الصحراء الواسعة"],
            ["البَيْدَاء", "الأرض القاحلة الواسعة"],
            ["القَفْر", "الأرض الخالية من السكان والنبات"],
            ["المَهْمَه", "الفلاة الواسعة البعيدة"],
            ["التِّيه", "الصحراء التي يصعب الاهتداء فيها"],
            ["المَفَاز", "الأرض الواسعة التي يُقطع فيها السفر"],
            ["الفَيْفَاء", "الأرض المستوية الواسعة"],
            ["السَّبْسَب", "الأرض المستوية الواسعة"],
            ["اليَمَامَة", "اسم موضع جغرافي، وليس مرادفًا للصحراء"],
            ["الحَرَّة", "أرض ذات حجارة بركانية سوداء"],
            ["الحَزْم", "الأرض المرتفعة الغليظة"],
            ["الرَّبْع", "المنزل أو الديار، وليس الصحراء"],
            ["القَيْع", "الأرض المستوية الواسعة"],
            ["النَّفُود", "مساحة واسعة من الرمال المتراكمة"]
        ]
    },
    {
        id: "sword",
        name: "أسماء السيف",
        icon: "⚔️",
        words: [
            ["سَيْف", "الاسم المعروف للسلاح"],
            ["حُسَام", "السيف القاطع"],
            ["مُهَنَّد", "السيف المصنوع من حديد الهند"],
            ["صَارِم", "السيف القاطع"],
            ["بَتَّار", "السيف شديد القطع"],
            ["قَاضِب", "السيف القاطع"],
            ["عَضْب", "السيف الحاد القاطع"],
            ["مَاضِي", "السيف النافذ في القطع"],
            ["مَشْرَفِيّ", "سيف منسوب إلى المشارف"],
            ["صَمْصَامَة", "السيف الصارم"],
            ["صَمْصَام", "السيف القاطع"],
            ["ذُو الفَقَار", "اسم سيف مشهور في التراث الإسلامي"],
            ["قَضِيب", "السيف أو السيف الدقيق"],
            ["فُلْق", "السيف الذي يشق ويقطع"],
            ["حُسَامَة", "من أسماء السيف"],
            ["مَأْثُور", "السيف الموروث"],
            ["قَلِيل", "من الألفاظ الواردة في أسماء السيوف"]
        ]
    },
    {
        id: "lion",
        name: "أسماء الأسد",
        icon: "🦁",
        words: [
            ["أَسَد", "الاسم المعروف للحيوان"],
            ["لَيْث", "القوي الشديد"],
            ["أُسَامَة", "الأسد"],
            ["حَيْدَر", "الأسد القوي الممتلئ الجسم"],
            ["حَيْدَرَة", "الأسد الشديد"],
            ["ضِرْغَام", "الأسد الشجاع القوي"],
            ["ضَيْغَم", "الأسد، وسُمّي بذلك لقوة عضّه"],
            ["غَضَنْفَر", "الأسد الضخم القوي"],
            ["قَسْوَرَة", "الأسد القوي الغالب"],
            ["هَزْبَر", "الأسد الشديد"],
            ["هَصُور", "الأسد القوي المفترس"],
            ["هَيْصُور", "الأسد الشديد"],
            ["دِرْغَام", "الأسد الشجاع"],
            ["رِئْبَال", "الأسد القوي"],
            ["فِرَاس", "الأسد، ويُطلق على الشجاع"],
            ["عَبَّاس", "الأسد العابس شديد الهيبة"],
            ["حَمْزَة", "الأسد، ويُقال للقوي الصلب"],
            ["سَبُع", "الأسد، ويُطلق على الحيوان المفترس"]
        ]
    }
];

// Get all words with their category names
function getAllWords() {
    return categories.flatMap(category =>
        category.words.map(word => ({
            arabic: word[0],
            meaning: word[1],
            category: category.name
        }))
    );
}

// Display categories
function displayCategories() {
    const container = document.getElementById("categoryList");

    if (!container) return;

    container.innerHTML = categories.map(category => `
        <button class="category-btn"
            onclick="showCategory('${category.id}')">
            ${category.icon} ${category.name}
        </button>
    `).join("");
}

// Display a category
function showCategory(id) {
    const category = categories.find(c => c.id === id);

    if (!category) return;

    const result = document.getElementById("results");

    result.innerHTML = `
        <h2>${category.icon} ${category.name}</h2>
        <p>عدد الكلمات: ${category.words.length}</p>
        <div class="dictionary-grid">
            ${category.words.map(word => `
                <div class="word-card">
                    <div class="arabic">${word[0]}</div>
                    <p>${word[1]}</p>
                    <button onclick="speak('${word[0]}')">
                        🔊 استمع
                    </button>
                </div>
            `).join("")}
        </div>
    `;
}

// Search Arabic words
function searchWord() {
    const input = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const result = document.getElementById("results");

    if (!input) {
        result.innerHTML = "<h2>الرجاء كتابة كلمة للبحث</h2>";
        return;
    }

    const matches = getAllWords().filter(word =>
        word.arabic.toLowerCase().includes(input) ||
        word.meaning.toLowerCase().includes(input) ||
        word.category.toLowerCase().includes(input)
    );

    if (matches.length === 0) {
        result.innerHTML = "<h2>لم يتم العثور على الكلمة!</h2>";
        return;
    }

    result.innerHTML = `
        <h2>نتائج البحث (${matches.length})</h2>
        <div class="dictionary-grid">
            ${matches.map(word => `
                <div class="word-card">
                    <div class="arabic">${word.arabic}</div>
                    <p>${word.meaning}</p>
                    <small>${word.category}</small>
                    <br><br>
                    <button onclick="speak('${word.arabic}')">
                        🔊 استمع
                    </button>
                </div>
            `).join("")}
        </div>
    `;
}

// Arabic pronunciation
function speak(word) {
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "ar-SA";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
}

// Show popular categories on startup
function displayPopularWords() {
    const container = document.getElementById("popularWords");

    if (!container) return;

    container.innerHTML = categories.map(category => `
        <div class="word-card"
            onclick="showCategory('${category.id}')">
            <h2>${category.icon}</h2>
            <h3>${category.name}</h3>
            <p>${category.words.length} كلمة</p>
        </div>
    `).join("");
}

// Initialize dictionary
displayCategories();
displayPopularWords();