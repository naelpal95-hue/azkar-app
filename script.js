const azkarData = {
    morning: [
        {
            text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
            count: 1,
            note: "مرة واحدة"
        },
        {
            text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ.",
            count: 1,
            note: "مرة واحدة"
        },
        {
            text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",
            count: 100,
            note: "100 مرة"
        },
        {
            text: "رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلَامِ دِينَاً، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيَّاً.",
            count: 3,
            note: "3 مرات"
        }
    ],
    evening: [
        {
            text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
            count: 1,
            note: "مرة واحدة"
        },
        {
            text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ.",
            count: 1,
            note: "مرة واحدة"
        },
        {
            text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",
            count: 3,
            note: "3 مرات"
        }
    ]
};

const azkarContainer = document.getElementById('azkar-container');
const tasbeehContainer = document.getElementById('tasbeeh-container');
const tabButtons = document.querySelectorAll('.tab-btn');

// عرض الأذكار
function renderAzkar(category) {
    azkarContainer.innerHTML = '';
    azkarData[category].forEach(zekr => {
        const card = document.createElement('div');
        card.className = 'zekr-card';
        
        let currentCount = zekr.count;

        card.innerHTML = `
            <p class="zekr-text">${zekr.text}</p>
            <div class="zekr-footer">
                <span class="zekr-note">التكرار: ${zekr.note}</span>
                <button class="counter-btn">${currentCount}</button>
            </div>
        `;

        const btn = card.querySelector('.counter-btn');
        btn.addEventListener('click', () => {
            if (currentCount > 0) {
                currentCount--;
                btn.textContent = currentCount === 0 ? '✓ تم' : currentCount;
                if (currentCount === 0) {
                    card.classList.add('done');
                }
            }
        });

        azkarContainer.appendChild(card);
    });
}

// التنقل بين الأقسام
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        if (category === 'tasbeeh') {
            azkarContainer.classList.add('hidden');
            tasbeehContainer.classList.remove('hidden');
        } else {
            tasbeehContainer.classList.add('hidden');
            azkarContainer.classList.remove('hidden');
            renderAzkar(category);
        }
    });
});

// السبحة الإلكترونية
let tasbeehCount = 0;
const countDisplay = document.getElementById('tasbeeh-count');
const textDisplay = document.getElementById('tasbeeh-text');

document.getElementById('count-btn').addEventListener('click', () => {
    tasbeehCount++;
    countDisplay.textContent = tasbeehCount;
});

document.getElementById('reset-btn').addEventListener('click', () => {
    tasbeehCount = 0;
    countDisplay.textContent = tasbeehCount;
});

document.querySelectorAll('.phrase-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        textDisplay.textContent = btn.getAttribute('data-phrase');
        tasbeehCount = 0;
        countDisplay.textContent = tasbeehCount;
    });
});

// تحميل أذكار الصباح افتراضياً
renderAzkar('morning');
