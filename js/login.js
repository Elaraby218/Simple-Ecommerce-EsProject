import { getUsers, setCurrentUser, redirectIfLoggedIn } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    redirectIfLoggedIn();

    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        emailError.textContent = '';
        passwordError.textContent = '';

        let isValid = true;

        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email is required';
            isValid = false;
        }

        if (!passwordInput.value) {
            passwordError.textContent = 'Password is required';
            isValid = false;
        }

        if (isValid) {
            const users = getUsers();
            const user = users.find(u => u.email === emailInput.value && u.password === passwordInput.value);

            if (user) {
                setCurrentUser(user);
                window.location.href = 'home.html';
            } else {
                emailError.textContent = 'Invalid email or password';
            }
        }
    });
});
