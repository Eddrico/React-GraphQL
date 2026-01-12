// UserDetail Component
// This component demonstrates:
// 1. Using variables in queries
// 2. Conditional queries (only fetching when we have an ID)
// 3. Handling nested data structures

import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_USER_BY_ID } from '../graphql/queries';

const UserDetail = () => {
  const [userId, setUserId] = useState('');
  const [searchId, setSearchId] = useState(null);

  // useQuery with skip option
  // skip: true means the query won't execute
  // This is useful for conditional queries
  const { loading, error, data } = useQuery(GET_USER_BY_ID, {
    variables: { id: searchId }, // Pass variables to the query
    skip: !searchId,              // Skip query if searchId is null/empty
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (userId.trim()) {
      setSearchId(userId);
    }
  };

  return (
    <div className="user-detail">
      <h2>Search User by ID</h2>
      
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter user ID"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading user...</p>}
      
      {error && (
        <div className="error">
          Error: {error.message}
        </div>
      )}

      {data?.user && (
        <div className="user-card">
          <h3>User Details</h3>
          <p><strong>ID:</strong> {data.user.id}</p>
          <p><strong>Name:</strong> {data.user.name}</p>
          <p><strong>Email:</strong> {data.user.email}</p>
          <p><strong>Age:</strong> {data.user.age}</p>
        </div>
      )}

      {searchId && !loading && !data?.user && (
        <p>User not found.</p>
      )}
    </div>
  );
};

export default UserDetail;

