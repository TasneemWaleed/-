/*// بيانات تجريبية (Mock Data)
const tools = [
    { id: 1, name: "آلة حاسبة FX-991", category: "هندسة", price: "20 ج/يوم", img: "https://via.placeholder.com/150" },
    { id: 2, name: "أدوات تشريح", category: "علوم/طب", price: "مجاني (مشاركة)", img: "https://via.placeholder.com/150" },
    { id: 3, name: "مايكروميتر دقيق", category: "هندسة", price: "50 ج/يوم", img: "https://via.placeholder.com/150" },
    { id: 4, name: "بالطو أبيض L", category: "معامل", price: "15 ج/يوم", img: "https://via.placeholder.com/150" }
];

function displayTools(toolsList) {
    const grid = document.getElementById('toolsGrid');
    grid.innerHTML = ''; // مسح المحتوى القديم

    toolsList.forEach(tool => {
        const card = `
            <div class="tool-card">
                <img src="${tool.img}" alt="${tool.name}">
                <h3>${tool.name}</h3>
                <p>القسم: ${tool.category}</p>
                <p class="price">${tool.price}</p>
                <button onclick="alert('تم إرسال طلب لزميلك!')">اطلب الآن</button>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// تشغيل العرض عند فتح الصفحة
displayTools(tools);

// وظيفة البحث
function searchTools() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    const filtered = tools.filter(t => t.name.toLowerCase().includes(term));
    displayTools(filtered);
}*/

// 1. عرض الأدوات في الصفحة الرئيسية
// بيانات تجريبية (Mock Data)
const tools = [
    { id: 1, name: "آلة حاسبة FX-991", category: "هندسة", price: "20 ج/يوم", img: "https://via.placeholder.com/200?text=Calc" },
    { id: 2, name: "أدوات تشريح", category: "علوم/طب", price: "مجاني", img: "https://via.placeholder.com/200?text=Tools" },
    { id: 3, name: "أدوات هندسية", category: "هندسة", price: "مجاني", img: "https://via.placeholder.com/200?text=Tools" },
    { id: 4, name: "ميكروسكوب", category: "علوم/طب", price: "50 ج/يوم", img: "https://via.placeholder.com/200?text=Lab" },
    { id: 5, name: "بالطو أبيض L", category: "معامل", price: "15 ج/يوم", img: "https://via.placeholder.com/200?text=Lab" }

];

const grid = document.getElementById('toolsGrid');
if(grid) {
    tools.forEach(t => {
        grid.innerHTML += `
            <div class="tool-card">
                <img src="${t.img}">
                <h3>${t.name}</h3>
                <p style="color:#6c5ce7; font-weight:bold;">${t.price}</p>
                <button style="border:none; background:#eee; padding:5px 15px; border-radius:5px; cursor:pointer;">تفاصيل</button>
            </div>
        `;
    });
}

// 2. معالجة نموذج التسجيل
const regForm = document.getElementById('regForm');
if(regForm) {
    regForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('userName').value;
        
        // إظهار تنبيه نجاح (بدل الـ Alert التقليدية ممكن تعملي Modal)
        alert(`تم تسجيلك بنجاح يا ${name}! سنقوم بتحويلك للصفحة الرئيسية.`);
        
        // التحويل لصفحة الهوم بعد ثانية واحدة
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
}
