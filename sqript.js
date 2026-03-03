// Telegram Web App ob'ektini initsializatsiya qilish
const tg = window.Telegram.WebApp;

// Ilovani to'liq ochish (tepaga tortish shart bo'lmaydi)
tg.expand();

// Telegram ranglariga moslashish (ixtiyoriy, lekin tavsiya etiladi)
tg.ready();

// Elementlarni tanlab olamiz
const mainBtn = tg.MainButton;
const userName = document.getElementById('user-name');

// 1. Foydalanuvchi ma'lumotlarini ko'rsatish
if (tg.initDataUnsafe?.user) {
    const user = tg.initDataUnsafe.user;
    userName.innerText = `Salom, ${user.first_name} ${user.last_name || ''}!`;
}

// 2. Main Button (Telegramning pastki qismidagi tugma) funksiyasi
function showOrderButton() {
    mainBtn.setText("BUYURTMANI TASDIQLASH");
    mainBtn.show();
    mainBtn.enable();
    
    // Tugma bosilganda
    mainBtn.onClick(() => {
        // Telefonda tebranish (vibratsiya) hosil qilish
        tg.HapticFeedback.notificationOccurred('success');
        
        // Botga ma'lumot yuborish (JSON formatida)
        const data = {
            item: "Smartfon",
            price: "500$",
            status: "ordered"
        };
        
        tg.sendData(JSON.stringify(data)); 
        // Izoh: sendData faqat KeyboardButton orqali ochilgan appda ishlaydi
        
        tg.close(); // Ilovani yopish
    });
}

// 3. Xatoliklar yoki ogohlantirishlar uchun
function triggerAlert() {
    tg.showAlert("Savatchaga qo'shildi!", () => {
        console.log("Foydalanuvchi OK ni bosdi");
    });
}

// 4. Rang sxemasi o'zgarganda (Dark/Light mode)
tg.onEvent('themeChanged', function() {
    document.body.style.backgroundColor = tg.backgroundColor;
});