// Apollo Client Configuration
// Apollo Client is a comprehensive state management library for JavaScript
// that enables you to manage both local and remote data with GraphQL

import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// HTTP Link: This connects Apollo Client to your GraphQL server
// The URI points to where your GraphQL server is running
// In production, this would be your actual API endpoint
const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql', // GraphQL server endpoint
});

// InMemoryCache: Apollo Client uses this to cache query results
// This improves performance by avoiding unnecessary network requests
// When you query the same data, Apollo will return cached results if available
const cache = new InMemoryCache({
  // You can customize cache behavior here
  // For example, you can define how to merge different types of data
});

// Create the Apollo Client instance
// This is the main client that will be used throughout your React app
export const client = new ApolloClient({
  link: httpLink,        // The link that connects to your GraphQL server
  cache: cache,          // The cache for storing query results
  defaultOptions: {
    // Default options for all queries
    watchQuery: {
      errorPolicy: 'all', // Return both data and errors (useful for learning)
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

