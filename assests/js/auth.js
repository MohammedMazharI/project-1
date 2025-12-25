document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const studentId = document.getElementById('studentId').value;
            const password = document.getElementById('password').value;
            
            if (studentId && password) {
                localStorage.setItem('tietLoggedIn', 'true');
                localStorage.setItem('studentId', studentId);
                window.location.href = 'pages/dashboard.html';
            }
        });
    }
    
    const isLoggedIn = localStorage.getItem('tietLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('index.html')) {
        window.location.href = '../index.html';
    }
});