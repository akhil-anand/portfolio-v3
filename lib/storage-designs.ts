import type { StorageDesign } from "./portfolio";

export const storageDesigns = {
  "API-Rate-Limiter": {
    schema: [
      { name: "Policy", fields: [["PK", "name"], ["Data", "algorithm, capacity, seconds, version"]] },
      { name: "Client", relation: "1 → many", fields: [["PK", "id"], ["FK", "policyName"], ["Unique", "digest"]] },
    ],
    description: "Clients share a policy in PostgreSQL. Each client has its own Redis quota, and changing the policy version starts a fresh counter.",
    redis: {
      title: "Redis · Rate limits",
      path: "src/algorithms.js",
      entries: [
        ["Key", "quota:{clientId}:{policyVersion}"],
        ["Fixed window", "Hash · bucket, used"],
        ["Sliding window", "Sorted set · request IDs scored by timestamp"],
        ["Token bucket", "Hash · credits, at"],
      ],
      description: "Each policy selects one strategy. A Lua script checks and updates the quota atomically, then sets an expiry so idle counters disappear.",
    },
  },
  "realtime-chat-application-NodeJS": {
    schema: [
      { name: "Member", fields: [["PK", "roomId, userId"], ["FK", "roomId"], ["FK", "userId"]] },
      { name: "Room", relation: "many → 1", fields: [["PK", "id"], ["FK", "ownerId"]] },
      { name: "Message", relation: "1 → many", fields: [["PK", "id"], ["FK", "roomId"], ["FK", "authorId"], ["Unique", "roomId, authorId, clientId"], ["Index", "roomId, id"]] },
    ],
    description: "The message index lets clients resume from the last message they saw. A unique client ID per room and author prevents duplicate messages on retry.",
  },
  "Inventory-Management-NestJS": {
    schema: [
      { name: "Product", fields: [["PK", "sku"]] },
      { name: "Balance", relation: "1 → many", fields: [["PK", "sku, warehouse"], ["FK", "sku"], ["FK", "warehouse"], ["Data", "quantity"]] },
      { name: "Warehouse", relation: "many → 1", fields: [["PK", "code"]] },
    ],
    description: "Each product has one balance per warehouse. A separate Movement table records transfers and uses a unique requestId to prevent double counting.",
  },
  "Notification-Service-NestJS": {
    schema: [
      { name: "Recipient", fields: [["PK", "id"]] },
      { name: "Notification", relation: "1 → many", fields: [["PK", "id"], ["FK", "recipientId"], ["Index", "recipientId, createdAt DESC, id DESC"]] },
    ],
    description: "The inbox index retrieves the newest notifications first. The worker stores the BullMQ job ID as the notification primary key so retries cannot create duplicate inbox entries.",
    redis: {
      title: "Redis · BullMQ delivery queue",
      path: "src/notifications/queue.js",
      entries: [
        ["Job", "deliver · UUID"],
        ["Payload", "recipient, message, requestId"],
        ["Retry delays", "1s → 2s → 4s"],
        ["Retention", "1,000 completed jobs and 1,000 failed jobs"],
      ],
      description: "BullMQ tracks pending work and retries in Redis. Delivered messages stay in PostgreSQL after the queue removes old jobs.",
    },
  },
  "Splitwise-style-Expense-Sharing-NestJS": {
    schema: [
      { name: "Member", fields: [["PK", "groupId, userId"]] },
      { name: "Expense", relation: "1 → many", fields: [["PK", "id"], ["FK", "groupId, payerId"], ["Unique", "groupId, requestId"]] },
      { name: "Share", relation: "1 → many", fields: [["PK", "expenseId, userId"], ["FK", "expenseId"], ["FK", "userId"]] },
    ],
    description: "The composite foreign key requires the payer to belong to the group. Each participant has at most one share per expense. Separate settlements record repayments.",
  },
  "Website-Uptime-Monitor-NodeJS": {
    schema: [
      { name: "Check", fields: [["PK", "id"], ["FK", "monitorId"], ["Index", "monitorId, checkedAt DESC"]] },
      { name: "Monitor", relation: "many → 1", fields: [["PK", "id"], ["Unique", "url"], ["Index", "enabled, nextAt"]] },
      { name: "Incident", relation: "1 → many", fields: [["PK", "id"], ["FK", "monitorId"], ["Data", "startedAt, resolvedAt"]] },
    ],
    description: "Each monitor keeps its check history and a separate outage timeline. A partial unique index in the migration allows only one unresolved incident per monitor.",
  },
  "Job-Application-Tracker-NestJS": {
    schema: [
      { name: "Transition", fields: [["PK", "applicationId, version"], ["FK", "applicationId"], ["Unique", "applicationId, stage"]] },
      { name: "Application", relation: "many → 1", fields: [["PK", "id"], ["FK", "ownerId"], ["Data", "version"]] },
      { name: "Reminder", relation: "1 → many", fields: [["PK", "id"], ["FK", "applicationId"], ["Index", "state, dueAt"]] },
    ],
    description: "Each application keeps a versioned stage history. The reminder scheduler uses a separate index to find pending reminders by due time.",
  },
} satisfies Record<string, StorageDesign>;
