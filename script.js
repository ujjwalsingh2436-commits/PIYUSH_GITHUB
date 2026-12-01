// ==========================================
// STUDENT DATA
// ==========================================

let students = [];


// ==========================================
// SET TODAY'S DATE
// ==========================================

function setDate() {

    const today = new Date();

    const options = {
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    document.getElementById("today").textContent =
        today.toLocaleDateString("en-IN", options);
}


// ==========================================
// ADD STUDENT
// ==========================================

function addStudent() {

    const input = document.getElementById("studentName");

    const name = input.value.trim();

    if (name === "") {

        alert("Please enter a student name.");

        return;
    }


    // Prevent duplicate names
    const alreadyExists = students.some(function(student) {
        return student.name.toLowerCase() === name.toLowerCase();
    });


    if (alreadyExists) {

        alert("This student is already added.");

        return;
    }


    const student = {

        id: Date.now(),

        name: name,

        status: "Not Marked"

    };


    students.push(student);

    input.value = "";

    displayStudents();

    updateStatistics();
}


// ==========================================
// DISPLAY STUDENTS
// ==========================================

function displayStudents() {

    const list = document.getElementById("studentList");

    const emptyMessage = document.getElementById("emptyMessage");


    list.innerHTML = "";


    // Show empty message
    if (students.length === 0) {

        emptyMessage.style.display = "block";

        return;

    } else {

        emptyMessage.style.display = "none";
    }


    students.forEach(function(student, index) {

        const row = document.createElement("tr");


        let statusClass = "status-pending";

        let statusText = "Not Marked";


        if (student.status === "Present") {

            statusClass = "status-present";

            statusText = "Present";

        } else if (student.status === "Absent") {

            statusClass = "status-absent";

            statusText = "Absent";
        }


        row.innerHTML = `

            <td>${index + 1}</td>

            <td>
                <span class="student-name">
                    ${student.name}
                </span>
            </td>

            <td>

                <span class="status-badge ${statusClass}">

                    <span>●</span>

                    ${statusText}

                </span>

            </td>

            <td>

                <div class="actions">

                    <button
                        class="present-btn"
                        onclick="markPresent(${student.id})">

                        ✓ Present

                    </button>


                    <button
                        class="absent-btn"
                        onclick="markAbsent(${student.id})">

                        ✕ Absent

                    </button>


                    <button
                        class="remove-btn"
                        onclick="removeStudent(${student.id})">

                        Remove

                    </button>

                </div>

            </td>

        `;


        list.appendChild(row);

    });
}


// ==========================================
// MARK PRESENT
// ==========================================

function markPresent(id) {

    const student = students.find(function(student) {

        return student.id === id;

    });


    if (student) {

        student.status = "Present";

    }


    displayStudents();

    updateStatistics();
}


// ==========================================
// MARK ABSENT
// ==========================================

function markAbsent(id) {

    const student = students.find(function(student) {

        return student.id === id;

    });


    if (student) {

        student.status = "Absent";

    }


    displayStudents();

    updateStatistics();
}


// ==========================================
// REMOVE STUDENT
// ==========================================

function removeStudent(id) {

    students = students.filter(function(student) {

        return student.id !== id;

    });


    displayStudents();

    updateStatistics();
}


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    let present = 0;

    let absent = 0;


    students.forEach(function(student) {

        if (student.status === "Present") {

            present++;

        }

        else if (student.status === "Absent") {

            absent++;

        }

    });


    const total = students.length;


    let attendanceRate = 0;


    if (total > 0) {

        attendanceRate =
            Math.round((present / total) * 100);

    }


    document.getElementById("totalStudents")
        .textContent = total;


    document.getElementById("presentCount")
        .textContent = present;


    document.getElementById("absentCount")
        .textContent = absent;


    document.getElementById("attendanceRate")
        .textContent = attendanceRate + "%";
}


// ==========================================
// ENTER KEY SUPPORT
// ==========================================

document.getElementById("studentName").addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            addStudent();

        }

    }
);


// ==========================================
// INITIALIZE
// ==========================================

setDate();

displayStudents();

updateStatistics();