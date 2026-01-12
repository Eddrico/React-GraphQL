// GraphQL Mutations
// Mutations are used to MODIFY data (create, update, delete)
// They are similar to POST, PUT, PATCH, DELETE requests in REST APIs

import { gql } from '@apollo/client';

// CREATE_USER Mutation
// This mutation creates a new user
// Mutations can return data, which is useful for getting the created object's ID
export const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!, $age: Int!) {
    # Mutation name and variables
    # All variables are required (indicated by !)
    createUser(name: $name, email: $email, age: $age) {
      # The createUser mutation returns the newly created user
      id      # The server generates this ID
      name
      email
      age
    }
  }
`;

// UPDATE_USER Mutation
// This mutation updates an existing user
// Only the fields you want to update need to be passed
export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String, $email: String, $age: Int) {
    # Notice: name, email, and age are optional (no !)
    # This allows partial updates
    updateUser(id: $id, name: $name, email: $email, age: $age) {
      id
      name
      email
      age
    }
  }
`;

// DELETE_USER Mutation
// This mutation deletes a user by ID
// It returns a boolean indicating success
export const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
    # This mutation returns a boolean, not an object
  }
`;

// CREATE_POST Mutation
// This mutation creates a post associated with a user
// Demonstrates creating related data
export const CREATE_POST = gql`
  mutation CreatePost($userId: ID!, $title: String!, $content: String!) {
    createPost(userId: $userId, title: $title, content: $content) {
      id
      title
      content
      createdAt
      user {
        # We can also fetch related user data in the mutation response
        id
        name
      }
    }
  }
`;

