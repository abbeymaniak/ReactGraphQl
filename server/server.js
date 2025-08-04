import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";



//mock db
const users = [
    { id: "1", name: "John Doe", age: 30, isMarried: false },
    { id: "2", name: "Jane Smith", age: 25, isMarried: true },
    { id: "3", name: "Alice Johnson", age: 28, isMarried: false },
    { id: "4", name: "Bob Brown", age: 35, isMarried: true },
    { id: "5", name: "Charlie White", age: 22, isMarried: false },
]

const typeDefs = `
 type Query {
   getUsers            : [User]
   getUserById(id: ID!): User
}

type Mutation {
   createUser(name: String!, age: Int!, isMarried: Boolean!): User
}

type User {
  id: ID
  name: String
  age: Int
  isMarried: Boolean
  }
`;

const resolvers = {
    Query: {
        getUsers: () => { 
            return users;
        },
        getUserById: (parent, args) => {
            const id = args.id;
            return users.find((users) => users.id === id)
        }
    },
    Mutation: {
        createUser: (parent, args) => {
            const newUser = {
                id: String(users.length + 1), // simple ID generation
                name: args.name,
                age: args.age,
                isMarried: args.isMarried
            };
            console.log(newUser);
            users.push(newUser);
            // return newUser;
        }
    }
};

const server = new ApolloServer({typeDefs, resolvers});

const { url} = await startStandaloneServer(server, {listen: {
  port: 4000},
});

console.log(`🚀 Server ready at ${url}`);


//// Quuery, Mutation
//// typeDefs, Resolvers