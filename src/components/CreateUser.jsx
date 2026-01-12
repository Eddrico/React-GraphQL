// CreateUser Component
// This component demonstrates how to use the useMutation hook
// useMutation is Apollo Client's React hook for executing GraphQL mutations

import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_USER } from '../graphql/mutations';
import { GET_ALL_USERS } from '../graphql/queries';

const CreateUser = () => {
  // Local state to manage form inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  // useMutation hook returns a tuple: [mutation function, result object]
  // The mutation function is what you call to execute the mutation
  // The result object contains loading, error, and data states
  const [createUser, { loading, error }] = useMutation(CREATE_USER, {
    // refetchQueries: After the mutation completes, refetch these queries
    // This ensures your UI stays in sync with the server data
    refetchQueries: [{ query: GET_ALL_USERS }],
    
    // Alternatively, you could use update() to manually update the cache
    // This is more efficient but requires more code
  });

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate input
    if (!name || !email || !age) {
      alert('Please fill in all fields');
      return;
    }

    try {
      // Execute the mutation with variables
      // The variables object maps to the $variables in your mutation
      const result = await createUser({
        variables: {
          name: name,
          email: email,
          age: parseInt(age), // Convert string to integer
        },
      });

      // If successful, clear the form
      if (result.data?.createUser) {
        setName('');
        setEmail('');
        setAge('');
        alert('User created successfully!');
      }
    } catch (err) {
      // Errors are also available in the error state from useMutation
      // But we can also catch them here
      console.error('Error creating user:', err);
    }
  };

  return (
    <div className="create-user">
      <h2>Create New User</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            disabled={loading} // Disable form while mutation is in progress
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create User'}
        </button>

        {/* Display mutation errors */}
        {error && (
          <div className="error">
            Error: {error.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default CreateUser;

