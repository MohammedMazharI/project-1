document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.main-nav a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
        
        if (link.textContent === 'Logout') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                localStorage.removeItem('tietLoggedIn');
                localStorage.removeItem('studentId');
                window.location.href = '../index.html';
            });
        }
    });
});