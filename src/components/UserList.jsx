// UserList Component
// This component demonstrates how to use the useQuery hook
// useQuery is Apollo Client's React hook for executing GraphQL queries

import { useQuery } from '@apollo/client';
import { GET_ALL_USERS } from '../graphql/queries';

const UserList = () => {
  // useQuery hook automatically executes the query when the component mounts
  // It returns an object with loading, error, and data states
  const { loading, error, data, refetch } = useQuery(GET_ALL_USERS);

  // Loading state: true while the query is in progress
  if (loading) {
    return (
      <div className="loading">
        <p>Loading users...</p>
      </div>
    );
  }

  // Error state: contains any errors that occurred during the query
  if (error) {
    return (
      <div className="error">
        <p>Error loading users: {error.message}</p>
        {/* GraphQL errors are usually more descriptive than REST API errors */}
      </div>
    );
  }

  // Data state: contains the query results
  // The structure matches the query structure you defined
  const users = data?.users || [];

  return (
    <div className="user-list">
      <h2>All Users</h2>
      
      {/* refetch() allows you to manually re-execute the query */}
      <button onClick={() => refetch()} className="refresh-btn">
        Refresh List
      </button>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id} className="user-item">
              <strong>{user.name}</strong> - {user.email} (Age: {user.age})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;

