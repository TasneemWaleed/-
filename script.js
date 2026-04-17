// بيانات تجريبية (Mock Data)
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
}
