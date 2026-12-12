
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import {
  registerUser,
  loginUser,
  getUserById,
  checkUsername
} from "../services/authApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Get saved user ID
  const getSavedUserId = () => {
    return (
      localStorage.getItem("userId") ||
      sessionStorage.getItem("userId")
    );
  };

  // Fetch current user after refresh
  const fetchCurrentUser = async () => {
    const userId = getSavedUserId();

    if (!userId) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const currentUser = await getUserById(userId);
      setUser(currentUser);
    } catch (error) {
      localStorage.removeItem("userId");
      sessionStorage.removeItem("userId");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  // Register new user
  const register = async (userData) => {

    const usernameExists = await checkUsername(
      userData.username
    );

    if (usernameExists) {
      throw new Error("Username already exists");
    }

    const existingEmail = await loginUser(userData.email);

    if (existingEmail.length > 0) {
      throw new Error("Email already registered");
    }

    const newUser = await registerUser({
      ...userData,
      avatar: "",
      createdAt: new Date().toISOString(),
      emailVerified: false
    });

    sessionStorage.setItem("userId", newUser.id);
    localStorage.removeItem("userId");

    setUser(newUser);

    return newUser;
  };

  // Login user
  const login = async (
    { email, password },
    rememberMe = false
  ) => {

    const users = await loginUser(email);

    const foundUser = users.find(
      (item) => item.password === password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    if (rememberMe) {
      localStorage.setItem("userId", foundUser.id);
      sessionStorage.removeItem("userId");
    } else {
      sessionStorage.setItem("userId", foundUser.id);
      localStorage.removeItem("userId");
    }

    setUser(foundUser);

    return foundUser;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("userId");
    sessionStorage.removeItem("userId");
    setUser(null);
  };

  // Authentication status
  const isAuthenticated = () => {
    return !!user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  return useContext(AuthContext);
};
