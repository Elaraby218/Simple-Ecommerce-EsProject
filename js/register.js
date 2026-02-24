import { getUsers, saveUser, redirectIfLoggedIn } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    redirectIfLoggedIn();

    const registerForm = document.getElementById('registerForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        confirmPasswordError.textContent = '';

        let isValid = true;
        if (!nameInput.value.trim()) {
            nameError.textContent = 'Name is required';
            isValid = false;
        }

        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(emailInput.value)) {
            emailError.textContent = 'Email is invalid';
            isValid = false;
        } else {
            const users = getUsers();
            if (users.find(u => u.email === emailInput.value)) {
                emailError.textContent = 'User with this email already exists';
                isValid = false;
            }
        }

        if (!passwordInput.value) {
            passwordError.textContent = 'Password is required';
            isValid = false;
        } else if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters';
            isValid = false;
        }

        if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordError.textContent = 'Passwords do not match';
            isValid = false;
        }

        if (isValid) {
            const newUser = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                password: passwordInput.value
            };
            
            saveUser(newUser);
            alert('Registration successful! Redirecting to login...');
            window.location.href = 'login.html';
        }
    });
});
