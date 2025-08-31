// import { pubsub } from "./mutation.js";
// export const Subscription = {
//     messageSent:{
//         subscribe: () => pubsub.asyncIterableIterator(["MESSAGE_SENT"])
// }
// }


import { withFilter } from 'graphql-subscriptions';
import { pubsub } from './mutation.js';

export const Subscription = {
  messageSent: {
    subscribe: withFilter(
      () => pubsub.asyncIterableIterator(['MESSAGE_SENT']),
      (payload, variables) => payload.messageSent.receiverId.toString() === variables.receiverId.toString()
    ),
  },
};
