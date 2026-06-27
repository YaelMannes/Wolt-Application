import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, set_user] = useState(null);
    const [token, set_token] = useState(null);

    function login(auth_data) {
        set_user(auth_data.user);
        set_token(auth_data.token);
    }

    function logout() {
        set_user(null);
        set_token(null);
    }

    function updateUser(newUserData) {
        set_user(prev => ({ ...prev, ...newUserData }));
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
