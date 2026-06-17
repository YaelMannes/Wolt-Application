function is_valid_email(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function is_valid_password(password) {
    return typeof password === "string" &&
        password.length >= 8 &&
        /[A-Za-z]/.test(password) &&
        /\d/.test(password);
}

function is_valid_phone(phone) {
    return /^05\d-?\d{7}$/.test(phone);
}

module.exports = {
    is_valid_email,
    is_valid_password,
    is_valid_phone
};
