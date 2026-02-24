

export const USERS_KEY = 'ecommerce_users';
export const CURRENT_USER_KEY = 'ecommerce_current_user';


export const getUsers = () => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};


export const saveUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};


export const setCurrentUser = (user) => {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};


export const getCurrentUser = () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
};


export const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = 'login.html';
};


export const checkAuth = () => {
    if (!getCurrentUser()) {
        window.location.href = 'login.html';
    }
};


export const redirectIfLoggedIn = () => {
    if (getCurrentUser()) {
        window.location.href = 'home.html';
    }
};
