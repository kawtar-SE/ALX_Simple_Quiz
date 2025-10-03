// 1️⃣ دالة للتحقق من إجابة المستخدم
function checkAnswer() {
    // 2️⃣ تحديد الإجابة الصحيحة
    let correctAnswer = "4";

    // 3️⃣ استرجاع الإجابة المختارة من المستخدم
    let selectedOption = document.querySelector('input[name="quiz"]:checked');

    // 4️⃣ التحقق واش المستخدم اختار جواب
    if (!selectedOption) {
        document.getElementById("feedback").textContent = "Please select an answer!";
        return; // إيقاف الدالة إذا لم يختر المستخدم شيء
    }

    let userAnswer = selectedOption.value;

    // 5️⃣ المقارنة مع الإجابة الصحيحة
    if (userAnswer === correctAnswer) {
        // 6️⃣ إذا كان الجواب صحيح، نعرض رسالة النجاح
        document.getElementById("feedback").textContent = "Correct! Well done.";
    } else {
        // 7️⃣ إذا كان الجواب خطأ، نعرض رسالة الخطأ
        document.getElementById("feedback").textContent = "That's incorrect. Try again!";
    }
}

// 8️⃣ إضافة حدث