let contactForm = document.querySelector('#contactForm');
let idCard = document.querySelector('#idCard');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    let name = document.querySelector('#name').value;
    let title = document.querySelector('#title').value;
    let email = document.querySelector('#email').value;
    let idNumber = document.querySelector('#idNumber').value;

    document.querySelector('#display-name').textContent = name || 'FULL NAME';
    document.querySelector('#display-title').textContent = title || 'JOB TITLE / ROLE';
    document.querySelector('#display-email').textContent = email || 'user@example.com';
    document.querySelector('#display-idNumber').textContent = idNumber || '00000';

    idCard.classList.remove('hidden');
    idCard.style.display = 'block';
}); 