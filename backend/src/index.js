import express from "express"
import { ApolloServer } from "apollo-server-express"
import {typeDefs} from "./schema/typeDefs.js"
import {resolvers} from "./schema/resolvers.js"
import connectDB from "./config/connectDB.js"
import dotenv from "dotenv";
import { auth } from "./auth/auth.js"
import { createServer } from "http";
import { WebSocketServer } from "ws";
import { useServer } from "graphql-ws/lib/use/ws";
import { makeExecutableSchema } from '@graphql-tools/schema';



dotenv.config();

const app = express()

connectDB()

const schema = makeExecutableSchema({
  typeDefs,
  resolvers,
});

const server = new ApolloServer({
 schema,
  context:({req}) => {
    const user = auth({req})
    return {user}
  }
})

await server.start()
server.applyMiddleware({ app })


const httpServer = createServer(app);

const wsServer = new WebSocketServer({
  server: httpServer,
  path: '/graphql',
});

useServer(
  {
    schema,
    context: (ctx) => {
    
      const token = ctx.connectionParams?.authorization || '';
      const user = auth({ headers: { authorization: token } });
      return { user };
    },
  },
  wsServer
);


httpServer.listen(4000, () =>
  console.log(`Server running at http://localhost:4000${server.graphqlPath}`)
);