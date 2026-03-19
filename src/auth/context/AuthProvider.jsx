import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {
    const userInfo = {
        name: 'a',
        pass: 1234,
        login: false,
    }
    return (
        <AuthContext.Provider value={userInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;