
export const validateFullName = (name) => {
  if (!name.trim()) {
    return "Full name is required";
  }

  if (name.trim().length < 2) {
    return "Full name must contain at least 2 characters";
  }

  if (!/^[a-zA-Z\s.'-]+$/.test(name.trim())) {
    return "Full name contains invalid characters";
  }

  return "";
};

export const validateUsername = (username) => {
  if (!username.trim()) {
    return "Username is required";
  }

  if (username.length < 3) {
    return "Username must be at least 3 characters";
  }

  if (username.length > 20) {
    return "Username cannot exceed 20 characters";
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return "Only letters, numbers and underscores allowed";
  }

  return "";
};

export const validateEmail = (email) => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return "Please enter a valid email address";
  }

  return "";
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must contain at least 6 characters";
  }

  return "";
};
