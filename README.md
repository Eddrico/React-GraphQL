# GraphQL React Demo - Learning Project

A comprehensive demo project to learn GraphQL with React and Apollo Client. This project includes detailed comments explaining every concept.

## 🎯 What You'll Learn

- **GraphQL Basics**: Understanding queries, mutations, and the schema
- **Apollo Client**: Setting up and using Apollo Client in React
- **React Hooks**: Using `useQuery` and `useMutation` hooks
- **GraphQL Concepts**: Variables, nested queries, caching, and error handling

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the GraphQL Server

In one terminal, start the GraphQL server:

```bash
npm run server
```

The server will run on `http://localhost:4000/graphql`

### 3. Start the React App

In another terminal, start the React development server:

```bash
npm run dev
```

The app will run on `http://localhost:3000`

## 📁 Project Structure

```
GraphQL/
├── src/
│   ├── apollo/
│   │   └── client.js          # Apollo Client configuration
│   ├── graphql/
│   │   ├── queries.js         # GraphQL queries (read operations)
│   │   └── mutations.js       # GraphQL mutations (write operations)
│   ├── components/
│   │   ├── UserList.jsx       # Demonstrates useQuery hook
│   │   ├── CreateUser.jsx     # Demonstrates useMutation hook (create)
│   │   ├── UserDetail.jsx     # Demonstrates queries with variables
│   │   └── DeleteUser.jsx     # Demonstrates delete mutations
│   ├── App.jsx                # Main app component with ApolloProvider
│   ├── App.css                # Styles
│   └── main.jsx               # Entry point
├── server.js                  # Simple GraphQL server
├── package.json
└── README.md
```

## 🔍 Key Concepts Explained

### 1. GraphQL Queries
Queries are used to **read** data. They're similar to GET requests in REST APIs.

Example:
```graphql
query GetAllUsers {
  users {
    id
    name
    email
  }
}
```

### 2. GraphQL Mutations
Mutations are used to **modify** data (create, update, delete). They're similar to POST/PUT/DELETE in REST.

Example:
```graphql
mutation CreateUser($name: String!, $email: String!, $age: Int!) {
  createUser(name: $name, email: $email, age: $age) {
    id
    name
  }
}
```

### 3. Apollo Client Hooks

- **useQuery**: Executes a query and returns `{ loading, error, data }`
- **useMutation**: Returns a mutation function and `{ loading, error }`

### 4. Variables
GraphQL allows you to pass variables to make queries/mutations dynamic:

```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    name
  }
}
```

## 🧪 Testing the Application

1. **View All Users**: The UserList component automatically loads and displays all users
2. **Create a User**: Fill in the form in the CreateUser component
3. **Search User**: Enter a user ID in the UserDetail component
4. **Delete User**: Enter a user ID in the DeleteUser component

## 📚 Additional Resources

- [GraphQL Official Docs](https://graphql.org/learn/)
- [Apollo Client Docs](https://www.apollographql.com/docs/react/)
- [GraphQL Schema Language](https://graphql.org/learn/schema/)

## 💡 Tips for Learning

1. **Read the Comments**: Every file has detailed comments explaining the code
2. **Experiment**: Try modifying queries to request different fields
3. **Check the Network Tab**: See how GraphQL requests are sent in your browser's DevTools
4. **Try GraphQL Playground**: You can test queries directly at `http://localhost:4000/graphql` (if you add a GraphQL playground)

## 🐛 Troubleshooting

- **Server not running**: Make sure the GraphQL server is running on port 4000
- **CORS errors**: The server includes CORS headers, but if you see errors, check the server.js file
- **Port conflicts**: If ports 3000 or 4000 are in use, modify them in vite.config.js and server.js

## 📝 Notes

- This is a learning project with a simple in-memory database
- In production, you'd use a real database and proper authentication
- The server implementation is simplified for educational purposes

Happy Learning! 🚀

