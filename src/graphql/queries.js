// GraphQL Queries
// Queries are used to READ data from your GraphQL server
// They are similar to GET requests in REST APIs

import { gql } from '@apollo/client';

// gql is a template literal tag that parses GraphQL query strings
// It helps with syntax highlighting and validation in your IDE

// GET_ALL_USERS Query
// This query fetches all users with their id, name, email, and age
// In GraphQL, you specify exactly which fields you want to receive
// This prevents over-fetching (getting more data than you need)
export const GET_ALL_USERS = gql`
  query GetAllUsers {
    # The query name (GetAllUsers) is optional but helps with debugging
    users {
      # Requesting the 'users' field from the root Query type
      id          # User's unique identifier
      name        # User's full name
      email       # User's email address
      age         # User's age
    }
  }
`;

// GET_USER_BY_ID Query
// This query fetches a single user by their ID
// Notice how we use variables ($id) to make queries dynamic
// Variables are defined in the query and passed when executing it
export const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    # $id is a variable of type ID! (required/non-nullable)
    user(id: $id) {
      # The user query accepts an id parameter
      id
      name
      email
      age
    }
  }
`;

// GET_USERS_WITH_POSTS Query
// This demonstrates nested queries - fetching related data
// GraphQL allows you to fetch related data in a single request
// This is one of GraphQL's main advantages over REST APIs
export const GET_USERS_WITH_POSTS = gql`
  query GetUsersWithPosts {
    users {
      id
      name
      email
      posts {
        # Nested query: get all posts for each user
        id
        title
        content
        createdAt
      }
    }
  }
`;

