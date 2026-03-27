// State Management
let students = JSON.parse(localStorage.getItem('students')) || [];

// DOM Elements
const studentTableBody = document.getElementById('studentTableBody');
const studentForm = document.getElementById('studentForm');
const studentModal = document.getElementById('studentModal');
const addStudentBtn = document.getElementById('addStudentBtn');
const closeModal = document.querySelector('.close');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const searchInput = document.getElementById('searchInput');
const classFilter = document.getElementById('classFilter');
const emptyState = document.getElementById('emptyState');
const totalStudentsCount = document.getElementById('totalStudents');
const todayLessonsCount = document.getElementById('todayLessons');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderStudents();
    updateStats();
    
    // Theme toggle setup
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.replace('dark-theme', 'light-theme');
        themeIcon.textContent = '☀️';
    }
});

// Modal Logic
addStudentBtn.onclick = () => {
    studentModal.style.display = 'block';
};

closeModal.onclick = () => {
    studentModal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target == studentModal) {
        studentModal.style.display = 'none';
    }
};

// Form Submission
studentForm.onsubmit = (e) => {
    e.preventDefault();
    
    const newStudent = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        class: document.getElementById('studentClass').value,
        subject: document.getElementById('studentSubject').value,
        date: document.getElementById('lessonDate').value,
        day: document.getElementById('lessonDay').value,
        notes: document.getElementById('notes').value
    };

    students.push(newStudent);
    saveStudents();
    renderStudents();
    updateStats();
    
    studentForm.reset();
    studentModal.style.display = 'none';
};

// Functions
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student record?')) {
        students = students.filter(s => s.id !== id);
        saveStudents();
        renderStudents();
        updateStats();
    }
}

function renderStudents(data = students) {
    studentTableBody.innerHTML = '';
    
    if (data.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    data.sort((a, b) => new Date(a.date) - new Date(b.date));

    data.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td style="font-weight: 500;">${student.name}</td>
            <td>Class ${student.class}</td>
            <td>${student.subject}</td>
            <td>
                <div style="font-size: 0.9rem;">${student.day}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted-dark);">${student.date}</div>
            </td>
            <td>
                <button onclick="deleteStudent(${student.id})" class="btn-delete" title="Delete">
                    🗑️
                </button>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
}

function updateStats() {
    totalStudentsCount.textContent = students.length;
    
    const today = new Date().toISOString().split('T')[0];
    const todayCount = students.filter(s => s.date === today).length;
    todayLessonsCount.textContent = todayCount;
    
    // Simple logic for "Upcoming" (next 7 days)
    const upcoming = students.filter(s => {
        const sDate = new Date(s.date);
        const now = new Date();
        now.setHours(0,0,0,0);
        return sDate > now;
    }).length;
    document.getElementById('upcomingLessons').textContent = upcoming;
}

// Search & Filter
searchInput.oninput = () => {
    const query = searchInput.value.toLowerCase();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.subject.toLowerCase().includes(query) || 
        s.class.toLowerCase().includes(query)
    );
    renderStudents(filtered);
};

classFilter.onchange = () => {
    const val = classFilter.value;
    const filtered = val ? students.filter(s => s.class.includes(val)) : students;
    renderStudents(filtered);
};

// Theme Toggle
themeToggle.onclick = () => {
    if (document.body.classList.contains('dark-theme')) {
        document.body.classList.replace('dark-theme', 'light-theme');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.replace('light-theme', 'dark-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    }
};
