import Modal from '../Modal.js';
import FormInput from '../FormInput.js';
import Button from '../Button.js';
import { createUser } from '../../services/usersApi.js';
import { store } from '../../state/store.js';

export default function UsersModal({ isOpen, onClose, mode = 'add' }) {
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const userData = {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      password: form.password.value,
      role: form.role.value, // admin, teacher, student, parent
    };

    try {
      const token = store.getState().auth.token; // Admin JWT
      await createUser(userData, token);
      alert('User created successfully!');
      onClose();
    } catch (err) {
      alert('Error creating user: ' + err.message);
    }
  };

  return Modal({
    title: mode === 'add' ? 'Add User' : 'Edit User',
    content: `
      <form id="userForm">
        ${FormInput({ label: 'First Name', name: 'firstName', type: 'text', required: true })}
        ${FormInput({ label: 'Last Name', name: 'lastName', type: 'text', required: true })}
        ${FormInput({ label: 'Email', name: 'email', type: 'email', required: true })}
        ${FormInput({ label: 'Password', name: 'password', type: 'password', required: ${mode === 'add'}})}
        <label>Role</label>
        <select name="role" required>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student" selected>Student</option>
          <option value="parent">Parent</option>
        </select>
        ${Button({ text: mode === 'add' ? 'Create User' : 'Update User', type: 'submit' })}
      </form>
    `,
    onRender: () => {
      document.getElementById('userForm').addEventListener('submit', handleSubmit);
    },
    onClose,
  });
}
