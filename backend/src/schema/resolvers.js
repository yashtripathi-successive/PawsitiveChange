import { Mutation } from "../modules/mutation.js";
import { Query } from "../modules/query.js";
import { Subscription } from "../modules/subscription.js";

export const resolvers = {
    Query:{
        ...Query
    },
    
    Mutation:{
        ...Mutation  
    },

    Subscription:{
        ...Subscription
    }
}
