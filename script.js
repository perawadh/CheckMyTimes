document.addEventListener('DOMContentLoaded', () => {
    // ---- ส่วนของระบบเช็คอิน-เช็คเอาท์ ----
    const checkInBtn = document.getElementById('check-in-btn');
    const checkOutBtn = document.getElementById('check-out-btn');
    const checkinTimeText = document.getElementById('checkin-time');
    const checkoutTimeText = document.getElementById('checkout-time');
    const employeeIdInput = document.getElementById('employee-id');

    checkInBtn.addEventListener('click', () => {
        const employeeId = employeeIdInput.value.trim();
        if (employeeId === '') {
            alert('กรุณากรอกรหัสประจำตัวนักศึกษา');
            return;
        }
        
        const now = new Date();
        const timeString = now.toLocaleString();
        checkinTimeText.textContent = timeString;
        console.log(`Student ID: ${employeeId} - Check In: ${timeString}`);
        // Reset Check Out time
        checkoutTimeText.textContent = '-';
    });

    checkOutBtn.addEventListener('click', () => {
        const employeeId = employeeIdInput.value.trim();
        if (employeeId === '') {
            alert('กรุณากรอกรหัสประจำตัวนักศึกษา');
            return;
        }

        const now = new Date();
        const timeString = now.toLocaleString();
        checkoutTimeText.textContent = timeString;
        console.log(`Student ID: ${employeeId} - Check Out: ${timeString}`);
    });

    // ---- ส่วนของปฏิทิน ----
    const toggleViewBtn = document.getElementById('toggle-view-btn');
    const checkinView = document.getElementById('checkin-view');
    const calendarView = document.getElementById('calendar-view');
    const calendarGrid = document.getElementById('calendar-grid');
    const year = 2568; // ปี พ.ศ. 2568

    const monthNames = [
        "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
        "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
    ];
    
    const dayNames = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    function createCalendar(year) {
        const adYear = year - 543;

        for (let i = 0; i < 12; i++) {
            const monthDiv = document.createElement('div');
            monthDiv.className = 'month';

            const monthHeader = document.createElement('div');
            monthHeader.className = 'month-header';
            monthHeader.textContent = monthNames[i] + ' ' + year;
            monthDiv.appendChild(monthHeader);

            const dayNamesDiv = document.createElement('div');
            dayNamesDiv.className = 'day-names';
            dayNames.forEach(day => {
                const dayName = document.createElement('div');
                dayName.textContent = day;
                dayNamesDiv.appendChild(dayName);
            });
            monthDiv.appendChild(dayNamesDiv);

            const daysGrid = document.createElement('div');
            daysGrid.className = 'days-grid';

            const firstDayOfMonth = new Date(adYear, i, 1).getDay();
            const daysInMonth = new Date(adYear, i + 1, 0).getDate();

            for (let j = 0; j < firstDayOfMonth; j++) {
                const emptyDay = document.createElement('div');
                emptyDay.className = 'empty-day';
                daysGrid.appendChild(emptyDay);
            }

            for (let day = 1; day <= daysInMonth; day++) {
                const dayDiv = document.createElement('div');
                dayDiv.className = 'day';
                dayDiv.textContent = day;

                const isWeekend = new Date(adYear, i, day).getDay() === 0 || new Date(adYear, i, day).getDay() === 6;
                if (isWeekend) {
                    dayDiv.classList.add('weekend');
                }
                
                if (adYear === currentYear && i === currentMonth && day === currentDate) {
                    dayDiv.classList.add('today');
                }

                daysGrid.appendChild(dayDiv);
            }

            monthDiv.appendChild(daysGrid);
            calendarGrid.appendChild(monthDiv);
        }
    }

    createCalendar(year);

    // ---- ฟังก์ชันสลับการแสดงผล ----
    toggleViewBtn.addEventListener('click', () => {
        if (checkinView.style.display === 'none') {
            checkinView.style.display = 'block';
            calendarView.style.display = 'none';
            toggleViewBtn.textContent = 'สลับไปปฏิทิน';
        } else {
            checkinView.style.display = 'none';
            calendarView.style.display = 'block';
            toggleViewBtn.textContent = 'สลับไปเช็คอิน';
        }
    });
});