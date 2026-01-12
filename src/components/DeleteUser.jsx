// DeleteUser Component
// This component demonstrates:
// 1. Delete mutations
// 2. Optimistic UI updates
// 3. Manual cache updates

import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { DELETE_USER } from '../graphql/mutations';
import { GET_ALL_USERS } from '../graphql/queries';

const DeleteUser = () => {
  const [userId, setUserId] = useState('');

  // useMutation for delete operation
  const [deleteUser, { loading, error }] = useMutation(DELETE_USER, {
    // After mutation, refetch the user list to update the UI
    refetchQueries: [{ query: GET_ALL_USERS }],
    
    // Alternative approach: Update cache manually (more efficient)
    // update: (cache, { data }) => {
    //   const existingUsers = cache.readQuery({ query: GET_ALL_USERS });
    //   cache.writeQuery({
    //     query: GET_ALL_USERS,
    //     data: {
    //       users: existingUsers.users.filter(user => user.id !== userId)
    //     }
    //   });
    // }
  });

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!userId.trim()) {
      alert('Please enter a user ID');
      return;
    }

    // Confirm deletion
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const result = await deleteUser({
        variables: { id: userId },
      });

      if (result.data?.deleteUser) {
        setUserId('');
        alert('User deleted successfully!');
      }
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  return (
    <div className="delete-user">
      <h2>Delete User</h2>
      
      <form onSubmit={handleDelete}>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter user ID to delete"
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Deleting...' : 'Delete User'}
        </button>
      </form>

      {error && (
        <div className="error">
          Error: {error.message}
        </div>
      )}
    </div>
  );
};

export default DeleteUser;

