import { Schema } from 'dynamoose';

export const UserSchema = new Schema({
  PK: {
    type: String,
    hashKey: true,
  },
  SK: {
    type: String,
    rangeKey: true,
  },

  id: {
    type: String,
  },
  username: {
    type: String,
  },
  email: {
    type: String,
  },
  createdAt: {
    type: String,
  },

  GSI1PK: {
    type: String,
    index: {
      type: 'global',
      rangeKey: 'GSI1SK',
      name: 'GSI1',
    },
  },
  GSI1SK: {
    type: String,
  },

  entityType: {
    type: String,
  },
});
