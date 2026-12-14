// ==========================================
//   إعداد العناصر
// ==========================================

const floorSelect = document.getElementById("floor");
const apartmentSelect = document.getElementById("apartment");
const registrationForm = document.getElementById("registrationForm");
const hasWhatsApp = document.getElementById("hasWhatsApp");
const whatsappWarning = document.getElementById("whatsappWarning");

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzhN3xom6NdHszUBue2GpFTcM49HE0Eo6n1O6owzNYyUPSaRZMKZRGrTt4nWeXjWswR/exec";


// ==========================================
//   1. تغيير أرقام الشقق تلقائياً
// ==========================================

floorSelect.addEventListener("change", function () {
    const floor = Number(this.value);
    apartmentSelect.innerHTML = "";

    if (!floor) {
        apartmentSelect.disabled = true;
        apartmentSelect.innerHTML = `<option value="">اختر الطابق أولاً / Choisir l'étage d'abord</option>`;
        return;
    }

    apartmentSelect.disabled = false;
    const firstApartment = (floor - 1) * 4 + 1;

    apartmentSelect.innerHTML = `<option value="">اختر رقم الشقة / Choisir l'appartement</option>`;

    for (let i = 0; i < 4; i++) {
        const option = document.createElement("option");
        option.value = firstApartment + i;
        option.textContent = firstApartment + i;
        apartmentSelect.appendChild(option);
    }
});


// ==========================================
//   2. إظهار تحذير عند اختيار "لا"
// ==========================================

hasWhatsApp.addEventListener("change", function () {
    if (this.value === "non") {
        whatsappWarning.style.display = "block";
    } else {
        whatsappWarning.style.display = "none";
    }
});


// ==========================================
//   3. منع الإرسال إذا كان الجواب "لا"
// ==========================================

registrationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (hasWhatsApp.value === "non") {
        whatsappWarning.style.display = "block";
        hasWhatsApp.focus();
        return;
    }

    if (hasWhatsApp.value !== "oui") {
        alert("⚠️ الرجاء الإجابة على سؤال واتساب / Veuillez répondre à la question WhatsApp");
        return;
    }

    const submitButton = this.querySelector("button[type='submit']");
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "جاري الإرسال... / Envoi en cours...";

    const formData = {
        fullName: document.getElementById("fullName").value.trim(),
        floor: document.getElementById("floor").value,
        apartment: document.getElementById("apartment").value,
        phone: document.getElementById("phone").value.trim(),
        hasWhatsApp: hasWhatsApp.value
    };

    try {
        const response = await fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify(formData),
            headers: { "Content-Type": "text/plain;charset=utf-8" }
        });

        const result = await response.json();

        if (result.status === "success") {
            alert("✅ تم إرسال طلبك بنجاح.\nDemande envoyée avec succès.");
            registrationForm.reset();
            apartmentSelect.disabled = true;
            apartmentSelect.innerHTML = `<option value="">اختر الطابق أولاً / Choisir l'étage d'abord</option>`;
            whatsappWarning.style.display = "none";
        } else {
            alert("❌ حدث خطأ: " + result.message);
        }

    } catch (error) {
        alert("❌ تعذر الاتصال بالخادم.\nImpossible de contacter le serveur.");
        console.error(error);
    }

    submitButton.disabled = false;
    submitButton.textContent = originalText;
});