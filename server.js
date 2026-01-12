// Simple GraphQL Server for Demo
// This is a basic GraphQL server using Node.js
// In production, you'd use a more robust solution like Apollo Server

const http = require("http");
const { graphql, buildSchema } = require("graphql");

// In-memory database (for demo purposes)
// In a real app, this would be a database like MongoDB, PostgreSQL, etc.
let users = [
  { id: "1", name: "John Doe", email: "john@example.com", age: 30 },
  { id: "2", name: "Jane Smith", email: "jane@example.com", age: 25 },
  { id: "3", name: "Bob Johnson", email: "bob@example.com", age: 35 },
];

let posts = [
  {
    id: "1",
    userId: "1",
    title: "My First Post",
    content: "This is my first post!",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    userId: "1",
    title: "GraphQL is Awesome",
    content: "I love GraphQL!",
    createdAt: new Date().toISOString(),
  },
];

// GraphQL Schema Definition (as a string)
// The schema defines what queries and mutations are available
// and what data types they work with
// Note: We'll parse this schema string using graphql's buildSchema
const schemaString = `
  # Type definitions define the structure of your data
  
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int!
    posts: [Post!]  # Nested type: a user can have multiple posts
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    createdAt: String!
    user: User!  # Nested type: a post belongs to a user
  }

  # Query type: defines all read operations
  type Query {
    # Get all users
    users: [User!]!
    
    # Get a single user by ID
    user(id: ID!): User
    
    # Get all posts
    posts: [Post!]!
  }

  # Mutation type: defines all write operations
  type Mutation {
    # Create a new user
    createUser(name: String!, email: String!, age: Int!): User!
    
    # Update an existing user
    updateUser(id: ID!, name: String, email: String, age: Int): User
    
    # Delete a user
    deleteUser(id: ID!): Boolean!
    
    # Create a new post
    createPost(userId: ID!, title: String!, content: String!): Post!
  }
`;

// Build the schema from the schema string
// We wrap this in a try-catch to handle any schema building errors
// Using const to ensure schema is not accidentally reassigned
const schema = (() => {
  try {
    const builtSchema = buildSchema(schemaString);
    if (!builtSchema) {
      throw new Error("Schema is null or undefined after building");
    }
    console.log("GraphQL schema built successfully");
    console.log("Schema type:", typeof builtSchema);
    return builtSchema;
  } catch (error) {
    console.error("Error building GraphQL schema:", error);
    console.error("Error details:", error.message);
    process.exit(1);
  }
})();

// Resolvers: Functions that handle the actual logic for queries and mutations
// Each field in your schema needs a resolver function
const root = {
  // Query Resolvers
  users: () => {
    // Return all users with their posts
    return users.map((user) => ({
      ...user,
      posts: posts.filter((post) => post.userId === user.id),
    }));
  },

  user: ({ id }) => {
    const user = users.find((u) => u.id === id);
    if (!user) return null;

    return {
      ...user,
      posts: posts.filter((post) => post.userId === user.id),
    };
  },

  posts: () => {
    return posts.map((post) => ({
      ...post,
      user: users.find((u) => u.id === post.userId),
    }));
  },

  // Mutation Resolvers
  createUser: ({ name, email, age }) => {
    const newUser = {
      id: String(users.length + 1),
      name,
      email,
      age,
    };
    users.push(newUser);
    return { ...newUser, posts: [] };
  },

  updateUser: ({ id, name, email, age }) => {
    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1) return null;

    if (name !== undefined) users[userIndex].name = name;
    if (email !== undefined) users[userIndex].email = email;
    if (age !== undefined) users[userIndex].age = age;

    return {
      ...users[userIndex],
      posts: posts.filter((post) => post.userId === users[userIndex].id),
    };
  },

  deleteUser: ({ id }) => {
    const userIndex = users.findIndex((u) => u.id === id);
    if (userIndex === -1) return false;

    users.splice(userIndex, 1);
    // Also delete associated posts
    posts = posts.filter((post) => post.userId !== id);
    return true;
  },

  createPost: ({ userId, title, content }) => {
    const user = users.find((u) => u.id === userId);
    if (!user) {
      throw new Error("User not found");
    }

    const newPost = {
      id: String(posts.length + 1),
      userId,
      title,
      content,
      createdAt: new Date().toISOString(),
    };
    posts.push(newPost);
    return {
      ...newPost,
      user,
    };
  },
};

// Create HTTP server
const server = http.createServer((req, res) => {
  // Enable CORS (Cross-Origin Resource Sharing)
  // This allows the React app (running on port 3000) to access this server
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Only handle POST requests (GraphQL queries/mutations are sent via POST)
  if (req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const { query, variables } = JSON.parse(body);

        // Validate that we have a query
        if (!query) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Query is required" }));
          return;
        }

        // Validate that schema exists
        if (!schema) {
          console.error("Schema is undefined!");
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "GraphQL schema not initialized" }));
          return;
        }

        // Log for debugging (remove in production)
        console.log("Executing GraphQL:", {
          query: query.substring(0, 100) + "...",
          variables: variables || {},
          schemaType: typeof schema,
          schemaExists: !!schema,
        });

        // Execute the GraphQL query/mutation
        // In GraphQL v16+, we use object syntax for better compatibility
        // Make sure schema is passed correctly
        const graphqlOptions = {
          schema: schema,
          source: query,
          rootValue: root,
          contextValue: {},
          variableValues: variables || {},
        };

        // Verify schema is in options
        if (!graphqlOptions.schema) {
          console.error("ERROR: Schema is missing from graphql options!");
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              error: "Internal server error: schema not available",
            })
          );
          return;
        }

        graphql(graphqlOptions)
          .then((result) => {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(result));
          })
          .catch((error) => {
            console.error("GraphQL execution error:", error);
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: error.message }));
          });
      } catch (error) {
        console.error("Request parsing error:", error);
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid request: " + error.message }));
      }
    });
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`GraphQL server running on http://localhost:${PORT}/graphql`);
  console.log(
    "You can test queries using the React app or a tool like Postman"
  );
});
