// Main App Component
// This component demonstrates how to wrap your app with ApolloProvider
// ApolloProvider makes the Apollo Client available to all child components

import { ApolloProvider } from '@apollo/client';
import { client } from './apollo/client';
import UserList from './components/UserList';
import CreateUser from './components/CreateUser';
import UserDetail from './components/UserDetail';
import DeleteUser from './components/DeleteUser';
import './App.css';

function App() {
  return (
    // ApolloProvider is a React Context Provider
    // It provides the Apollo Client instance to all components in the tree
    // Any component can now use useQuery, useMutation, etc.
    <ApolloProvider client={client}>
      <div className="app">
        <header className="app-header">
          <h1>GraphQL React Demo</h1>
          <p className="subtitle">
            A learning project to understand GraphQL with React and Apollo Client
          </p>
        </header>

        <main className="app-main">
          {/* 
            Each component below demonstrates different GraphQL concepts:
            
            1. UserList: Basic query (GET_ALL_USERS)
            2. CreateUser: Create mutation (CREATE_USER)
            3. UserDetail: Query with variables (GET_USER_BY_ID)
            4. DeleteUser: Delete mutation (DELETE_USER)
          */}
          
          <div className="section">
            <UserList />
          </div>

          <div className="section">
            <CreateUser />
          </div>

          <div className="section">
            <UserDetail />
          </div>

          <div className="section">
            <DeleteUser />
          </div>
        </main>

        <footer className="app-footer">
          <p>
            <strong>Key GraphQL Concepts Demonstrated:</strong>
          </p>
          <ul>
            <li>Queries: Reading data from the server</li>
            <li>Mutations: Modifying data (create, update, delete)</li>
            <li>Variables: Passing dynamic values to queries/mutations</li>
            <li>Cache: Apollo Client's automatic caching system</li>
            <li>Loading & Error States: Handling async operations</li>
          </ul>
        </footer>
      </div>
    </ApolloProvider>
  );
}

export default App;

