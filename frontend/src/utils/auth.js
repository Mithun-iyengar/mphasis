export const getToken = () => localStorage.getItem('token');

export const setSession = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const getStoredUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const clearSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
