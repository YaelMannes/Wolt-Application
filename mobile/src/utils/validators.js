export function is_valid_email(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function is_valid_password(password) {
    return typeof password === "string" &&
        password.length >= 8 &&
        /[A-Za-z]/.test(password) &&
        /\d/.test(password);
}
