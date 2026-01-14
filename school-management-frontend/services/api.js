import { apiRequest } from './api.js'; // your base API helper

/**
 * Create a new user (admin only)
 * @param {Object} userData - { firstName, lastName, email, password, role }
 * @param {string} token - Admin JWT token
 * @returns {Promise<Object>} Created user
 */
export const createUser = async (userData, token) => {
  try {
    const endpoint = `/users/${userData.role}s`; // e.g., /users/students
    const res = await apiRequest(endpoint, 'POST', userData, token);

    if (res.message === 'Failed') {
      throw new Error(res.error || 'Failed to create user');
    }

    return res;
  } catch (err) {
    throw new Error(err.message);
  }
};

