document.addEventListener("DOMContentLoaded", () => {
  const monthLabel   = document.getElementById("month-label");
  const calendarGrid = document.getElementById("calendar-grid");
  const prevBtn      = document.getElementById("prev-month");
  const nextBtn      = document.getElementById("next-month");

  const today        = new Date();
  let currentMonth   = today.getMonth();      // 0 = Enero
  let currentYear    = today.getFullYear();

  const monthNames = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  function updateMonthLabel() {
    monthLabel.textContent = `${monthNames[currentMonth]} ${currentYear}`;
  }

  function generateCalendar(month, year) {
    calendarGrid.innerHTML = "";

    // Encabezados de día
    ["Lu","Ma","Mi","Ju","Vi","Sa","Do"].forEach(day => {
      const wd = document.createElement("div");
      wd.className = "calendar-weekday";
      wd.textContent = day;
      calendarGrid.appendChild(wd);
    });

    // Calcula primer y último día
    const firstDay = new Date(year, month, 1);
    const lastDate = new Date(year, month + 1, 0).getDate();
    const startIndex = (firstDay.getDay() + 6) % 7; // Lunes=0

    // Celdas vacías iniciales
    for (let i = 0; i < startIndex; i++) {
      const empty = document.createElement("div");
      empty.className = "calendar-date";
      calendarGrid.appendChild(empty);
    }

    // Celdas de fechas
    for (let d = 1; d <= lastDate; d++) {
      const cell = document.createElement("div");
      cell.className = "calendar-date";
      cell.textContent = d;

      // Resalta hoy
      if (
        d === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
      ) {
        cell.classList.add("today-date");
      }

      calendarGrid.appendChild(cell);
    }
  }

  function changeMonth(offset) {
    currentMonth += offset;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    } else if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    updateMonthLabel();
    generateCalendar(currentMonth, currentYear);
  }

  prevBtn.addEventListener("click", () => changeMonth(-1));
  nextBtn.addEventListener("click", () => changeMonth(1));

  // Inicializa
  updateMonthLabel();
  generateCalendar(currentMonth, currentYear);
});