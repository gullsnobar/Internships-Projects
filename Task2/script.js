document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Reset errors
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.style.display = 'none');

    let isValid = true;

    // Validate name
    const nameInput = document.getElementById('fullName');
    if (nameInput.value.trim() === '') {
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    }

    // Validate email
    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    }

    // Validate subject
    const subjectInput = document.getElementById('subject');
    if (subjectInput.value.trim() === '') {
        document.getElementById('subjectError').style.display = 'block';
        isValid = false;
    }

    // Validate message
    const messageInput = document.getElementById('message');
    if (messageInput.value.trim() === '') {
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    }

    // If form is valid, show success message
    if (isValid) {
        document.getElementById('contactForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
    }
});