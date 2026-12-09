
// SAVE TASKS
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

let currentDate = new Date();
currentDate.setDate(1);
let selectedDay = getDateKey(new Date());

// FORMAT DATE
function getDateKey(date) {
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, "0");
    let day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// SAVE CHANGES
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// CHANGE PAGES
function showPage(page) {
    document.querySelectorAll(".main-content section")
        .forEach(section => section.hidden = true);

    document.getElementById(page).hidden = false;

    if (page === "calendar") {
        renderCalendar();
    }

    if (page === "tasks") {
        renderTasks();
    }

    if (page === "important") {
        renderImportant();
    }
}

// ADD TASK
function addTask() {
    let name = document.getElementById("taskName").value.trim();
    let date = document.getElementById("dueDate").value;
    let important = document.getElementById("importantTask").checked;

    if (name === "" || date === "") {
        alert("Please enter a task and due date!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        date: date,
        important: important,
        completed: false
    });

    saveTasks();

    document.getElementById("taskName").value = "";
    document.getElementById("dueDate").value = "";
    document.getElementById("importantTask").checked = false;

    renderTasks();
    renderImportant();
    renderCalendar();
}

// DISPLAY TASKS
function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        let item = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = task.name + " — Due: " + task.date;

        if (task.completed) {
            name.style.textDecoration = "line-through";
        }

        item.appendChild(name);

        if (task.important) {
            item.appendChild(document.createTextNode(" ⭐"));
        }

        let completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";
        completeButton.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
            renderImportant();
            renderCalendar();
        };

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
            renderImportant();
            renderCalendar();
        };

        item.appendChild(document.createElement("br"));
        item.appendChild(completeButton);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });
}

// IMPORTANT TASKS
function renderImportant() {
    let list = document.getElementById("importantList");
    list.innerHTML = "";

    tasks.filter(task => task.important).forEach(task => {
        let item = document.createElement("li");
        item.textContent = task.name + " — Due: " + task.date;
        list.appendChild(item);
    });
}

// CHANGE MONTH
function changeMonth(amount) {
    currentDate.setMonth(currentDate.getMonth() + amount);
    renderCalendar();
}

// BUILD CALENDAR
function renderCalendar() {
    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    let monthName = currentDate.toLocaleString("default", {
        month: "long"
    });

    document.getElementById("monthYear").textContent =
        monthName + " " + year;

    let calendar = document.getElementById("calendarDays");
    calendar.innerHTML = "";

    // WEEKDAY HEADINGS
    let weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    weekdays.forEach(day => {
        let heading = document.createElement("div");
        heading.className = "weekday";
        heading.textContent = day;
        calendar.appendChild(heading);
    });

    let firstDay = new Date(year, month, 1).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    // EMPTY SPACES BEFORE THE FIRST DAY
    for (let i = 0; i < firstDay; i++) {
        let empty = document.createElement("div");
        empty.className = "empty-day";
        calendar.appendChild(empty);
    }

    // CALENDAR DATES
    for (let day = 1; day <= daysInMonth; day++) {
        let date = new Date(year, month, day);
        let dateKey = getDateKey(date);

        let dayTasks = tasks.filter(task =>
            task.date === dateKey
        );

        let button = document.createElement("button");

        button.textContent = day;

        if (dayTasks.length > 0) {
            button.classList.add("has-task");
            button.textContent += " • " + dayTasks.length;
        }

        if (dateKey === getDateKey(new Date())) {
            button.classList.add("today");
        }

        if (dateKey === selectedDay) {
            button.classList.add("selected-day");
        }

        button.onclick = () => {
            selectedDay = dateKey;
            renderCalendar();
            showDateTasks();
        };

        calendar.appendChild(button);
    }

    showDateTasks();
}

// SHOW TASKS FOR SELECTED DATE
function showDateTasks() {
    let list = document.getElementById("calendarTasks");
    list.innerHTML = "";

    document.getElementById("selectedDate").textContent =
        selectedDay;

    let dayTasks = tasks.filter(task =>
        task.date === selectedDay
    );

    if (dayTasks.length === 0) {
        let item = document.createElement("li");
        item.textContent = "No tasks due on this day! 🌷";
        list.appendChild(item);
        return;
    }

    dayTasks.forEach(task => {
        let item = document.createElement("li");
        item.textContent =
            (task.completed ? "✓ " : "") + task.name;

        list.appendChild(item);
    });
}

// INITIAL DISPLAY
renderTasks();
renderImportant();
renderCalendar();
