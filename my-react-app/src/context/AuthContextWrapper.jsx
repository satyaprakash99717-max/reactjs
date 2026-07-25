import { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

const AuthContextWrapper = ({ children }) => {


  const register = (formData) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(
    (user) => user.email === formData.email
  );

  if (existingUser) {
    return false;
  }

  const newUser = {
    name: formData.name,
    email: formData.email,
    password: formData.password,
    image: "/medical.png",
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  return true;
};
  
  const [isLoggedIn, setLoggedIn] = useState(() => {
    const stored = localStorage.getItem("isLoggedIn");
    return stored ? JSON.parse(stored) : false;
  });

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);


const login = (formData) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const foundUser = users.find(
    (user) =>
      user.email === formData.email &&
      user.password === formData.password
  );

  if (!foundUser) {
    return false;
  }

  setUser({
    name: foundUser.name,
    email: foundUser.email,
    image: foundUser.image,
  });

  setLoggedIn(true);
  return true;
};

  const logout = () => {
    setUser(null);
    setLoggedIn(false);
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login,
        register,
        logout,
        user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextWrapper;
export { AuthContext };