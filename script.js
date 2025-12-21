let students = [];
let nextId = 1;

document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
    document.getElementById('studentForm').addEventListener('submit', addStudent);
    updateDisplay();
});

function addStudent(e) {
    e.preventDefault();
    
    const name = document.getElementById('studentName').value.trim();
    const grade = parseFloat(document.getElementById('studentGrade').value);
    
    if (!validateInput(name, grade)) {
        return;
    }
    
    const student = {
        id: nextId++,
        name: name,
        grade: grade
    };
    
    students.push(student);
    
    document.getElementById('studentName').value = '';
    document.getElementById('studentGrade').value = '';
    
    updateDisplay();
    saveStudents();
}

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    updateDisplay();
    saveStudents();
}

function validateInput(name, grade) {
    if (!name) {
        showError('Please enter a student name');
        return false;
    }
    
    if (students.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        showError('Student name already exists');
        return false;
    }
    
    if (isNaN(grade) || grade < 0 || grade > 100) {
        showError('Grade must be between 0 and 100');
        return false;
    }
    
    return true;
}

function calculateAverage() {
    if (students.length === 0) return 0;
    const total = students.reduce((sum, student) => sum + student.grade, 0);
    return total / students.length;
}

function updateDisplay() {
    updateStudentsList();
    updateStats();
}

function updateStudentsList() {
    const tbody = document.getElementById('studentsBody');
    
    if (students.length === 0) {
        tbody.innerHTML = `
            <tr id="emptyRow">
                <td colspan="3">No students added yet</td>
            </tr>
        `;
        return;
    }
    
    const average = calculateAverage();
    
    tbody.innerHTML = students.map(student => {
        const isAboveAverage = student.grade > average;
        return `
            <tr class="${isAboveAverage ? 'above-average' : ''}">
                <td>${student.name}</td>
                <td>${student.grade}%</td>
                <td>
                    <button onclick="deleteStudent(${student.id})" class="delete-btn">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateStats() {
    document.getElementById('totalStudents').textContent = students.length;
    
    if (students.length === 0) {
        document.getElementById('averageGrade').textContent = '--';
    } else {
        const average = calculateAverage();
        document.getElementById('averageGrade').textContent = average.toFixed(1) + '%';
    }
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    
    setTimeout(() => {
        errorDiv.classList.add('hidden');
    }, 3000);
}

function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
    localStorage.setItem('nextId', nextId.toString());
}

function loadStudents() {
    const saved = localStorage.getItem('students');
    if (saved) {
        students = JSON.parse(saved);
    }
    
    const savedId = localStorage.getItem('nextId');
    if (savedId) {
        nextId = parseInt(savedId);
    }
}