interface User {
  email: string;
  passwordHash: string; // In a real app, this would be a securely hashed password
}

const USERS_KEY = 'photospark_users';
const SESSION_KEY = 'photospark_session';

// Helper to get users from localStorage
const getUsers = (): User[] => {
  const usersJson = localStorage.getItem(USERS_KEY);
  return usersJson ? JSON.parse(usersJson) : [];
};

// Helper to save users to localStorage
const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const register = (email: string, password: string): User => {
  const users = getUsers();
  const existingUser = users.find(user => user.email.toLowerCase() === email.toLowerCase());

  if (existingUser) {
    throw new Error('An account with this email already exists.');
  }

  if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
  }

  const newUser: User = {
    email: email,
    // NOTE: This is NOT secure. In a real application, you would use a library
    // like bcrypt to hash the password before storing it.
    passwordHash: password,
  };

  users.push(newUser);
  saveUsers(users);

  return newUser;
};

export const login = (email: string, password: string): User => {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.passwordHash !== password) {
    throw new Error('Invalid email or password.');
  }

  // Set session
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email }));

  return user;
};

export const logout = (): void => {
  localStorage.removeItem(SESSION_KEY);
};

export const getCurrentUser = (): { email: string } | null => {
  const sessionJson = localStorage.getItem(SESSION_KEY);
  return sessionJson ? JSON.parse(sessionJson) : null;
};
