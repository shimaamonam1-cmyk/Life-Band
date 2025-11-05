// 🔹 التنقل بين الصفحات
function openPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  resetTimer(); // إعادة ضبط مؤقت الخمول عند كل تنقل
}

let device;

// 🔹 الاتصال بالسوار الذكي عبر البلوتوث
async function connectBluetooth() {
  try {
    device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: ['battery_service']
    });
    document.getElementById('medicine-status').innerText = '✅ تم التوصيل بالسوار';
  } catch (error) {
    alert('❌ لم يتم الاتصال: ' + error);
  }
}

// 🔹 تعيين منبّه الدواء
function setMedicineAlarm() {
  const timeInput = document.getElementById('medicine-time').value;
  if (!timeInput) return alert('من فضلك اختر وقت الدواء');
  
  const [hours, minutes] = timeInput.split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  let delay = target - now;
  if (delay < 0) delay += 24 * 60 * 60 * 1000; // اليوم التالي

  document.getElementById('medicine-status').innerText = '⏳ سيتم التنبيه عند ' + timeInput;

  setTimeout(() => {
    alert('💊 حان وقت الدواء!');
    speak('حان وقت الدواء!');
    vibrateBand();
  }, delay);
}

// 🔹 اهتزاز السوار أو الجهاز
async function vibrateBand() {
  if (!device) {
    alert('⚠️ لم يتم توصيل السوار بعد!');
    return;
  }
  navigator.vibrate(2000);
}

// 🔹 حفظ المواعيد
function setAppointment() {
  const time = document.getElementById('appointment-time').value;
  if (!time) return alert('من فضلك اختر الموعد');
  document.getElementById('appointment-status').innerText = '📅 تم حفظ الموعد: ' + time;
}

// 🔹 نطق صوتي للتذكير
function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar-SA';
  speechSynthesis.speak(utterance);
}

// 🔹 جعل صفحة البداية تظهر دائمًا عند التحميل
window.addEventListener('load', () => {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('start-page').classList.add('active');
  resetTimer();
});

// 🔹 مؤقت الخمول (العودة التلقائية إلى صفحة البداية)
let inactivityTimer;

function resetTimer() {
  clearTimeout(inactivityTimer);
  inactivityTimer = setTimeout(() => {
    openPage('start-page');
  }, 60000); // بعد 60 ثانية من الخمول (يمكنك تعديل الوقت)
}

// 🔹 إعادة ضبط المؤقت عند أي تفاعل
document.addEventListener('mousemove', resetTimer);
document.addEventListener('keypress', resetTimer);
document.addEventListener('click', resetTimer);
