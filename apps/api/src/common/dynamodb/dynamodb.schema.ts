import { Schema } from 'dynamoose';

export const EcommerceSchema = new Schema(
  {
    // Primary Keys
    PK: {
      type: String,
      hashKey: true, // Partition Key
      required: true,
    },
    SK: {
      type: String,
      rangeKey: true, // Sort Key
      required: true,
    },

    // Entity Type (helps identify what kind of record this is)
    entityType: {
      type: String,
    },

    // GSI1 - For reverse lookups and secondary access patterns
    GSI1PK: {
      type: String,
      index: {
        name: 'GSI1',
        type: 'global',
        rangeKey: 'GSI1SK',
      },
    },
    GSI1SK: {
      type: String,
    },

    // GSI2 - For additional access patterns
    GSI2PK: {
      type: String,
      index: {
        name: 'GSI2',
        type: 'global',
        rangeKey: 'GSI2SK',
      },
    },
    GSI2SK: {
      type: String,
    },

    id: {
      type: String,
    },
    createdAt: {
      type: String,
    },
    updatedAt: {
      type: String,
    },
    status: {
      type: String,
    },

    email: {
      type: String,
    },
    name: {
      type: String,
    },
    userId: {
      type: String,
    },
    targetId: {
      type: String,
    },
    content: {
      type: String,
    },

    metadata: {
      type: Object,
    },
  },
  {
    timestamps: false,
    saveUnknown: true,
  },
);
