In RabbitMQ, Producers don’t usually send messages directly to queues.
Instead, they send messages to an Exchange.

👉 The Exchange decides which queue(s) should receive the message.

🔎 Types of Exchanges

1.Direct → Routes message to a queue where the routing key matches exactly.

Example: "error" → goes to error_logs queue.

"info" → goes to info_logs queue.

2.Fanout → Broadcasts the message to all queues bound to it.

Example: Send "Breaking News" → every queue listening gets it.

3.Topic → Routes based on a pattern.

Example:

"ride.new" → goes to new ride queue.

"ride.update" → goes to update ride queue.

Consumers can subscribe with wildcards like "ride.*"