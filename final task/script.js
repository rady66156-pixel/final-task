// مصفوفة حفظ الطلاب
const studentsList = [];


// ======================
// Student Class
// ======================

class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        this.name = name;

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // ===== المادة الأولى =====

    set grade1(value) {

        if (value === "" || value === null || isNaN(value)) {
            throw new Error("يجب إدخال درجة المادة الأولى");
        }

        if (value < 0 || value > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و 100");
        }

        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    // ===== المادة الثانية =====

    set grade2(value) {

        if (value === "" || value === null || isNaN(value)) {
            throw new Error("يجب إدخال درجة المادة الثانية");
        }

        if (value < 0 || value > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و 100");
        }

        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    // ===== المادة الثالثة =====

    set grade3(value) {

        if (value === "" || value === null || isNaN(value)) {
            throw new Error("يجب إدخال درجة المادة الثالثة");
        }

        if (value < 0 || value > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و 100");
        }

        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    // ===== الحضور =====

    set attendance(value) {

        if (value === "" || value === null || isNaN(value)) {
            throw new Error("يجب إدخال نسبة الحضور");
        }

        if (value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب المتوسط

    getAverage() {

        return (
            this.grade1 +
            this.grade2 +
            this.grade3
        ) / 3;
    }
}


// ======================
// DOM
// ======================

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addBtn = document.getElementById("addStudentBtn");
const graceBtn = document.getElementById("activateCommitteeBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("finalReportBox");


// ======================
// إضافة طالب
// ======================

addStudentBtn.onclick = function () {

    try {

        errorBox.classList.add("d-none");

        if (studentName.value.trim() === "") {
            throw new Error("يجب إدخال اسم الطالب");
        }

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        studentsBox.innerHTML += `
            <div class="alert alert-success">
                ${student.name}
            </div>
        `;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {

        errorBox.classList.remove("d-none");
        errorBox.innerHTML = error.message;
    }
};


// ======================
// لجنة الرأفة
// ======================

graceBtn.onclick = function () {

    const strugglingStudents = studentsList.filter(student => {

        const avg = student.getAverage();

        return avg >= 40 && avg <= 49;
    });

    const updatedStudents = strugglingStudents.map(student => {

        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };
    });

    const total = updatedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    const finalAverage =
        updatedStudents.length > 0
            ? (total / updatedStudents.length).toFixed(2)
            : 0;

    const names = updatedStudents.map(
        student => `<li>${student.name}</li>`
    ).join("");

    reportBox.innerHTML = `
    
        <h5 class="mb-3">تقرير لجنة الرأفة</h5>

        <p>
            <strong>عدد الطلاب المتعثرين:</strong>
            ${updatedStudents.length}
        </p>

        <p>
            <strong>أسماء الطلاب:</strong>
        </p>

        <ul>
            ${names || "<li>لا يوجد طلاب متعثرون</li>"}
        </ul>

        <p>
            <strong>
                المتوسط العام بعد الرأفة:
            </strong>
            ${finalAverage}
        </p>
    `;
};