const bookingForm = document.getElementById('bookingForm');
const dateInput = document.getElementById('date');

// Өткен күнді таңдауға жол бермеу
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split('T')[0];
dateInput.min = localToday;

bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const type = document.getElementById('type').value;
  const date = dateInput.value;

  if (!name || !phone || !type || !date) {
    document.getElementById('message').textContent =
      'Өтінеміз, міндетті жолдарды толтырыңыз.';
    return;
  }

  document.getElementById('message').textContent =
    `Рақмет, ${name}! ${type} түсіріліміне өтінішіңіз қабылданды. Біз сізбен хабарласамыз.`;

  bookingForm.reset();
  dateInput.min = localToday;
});
