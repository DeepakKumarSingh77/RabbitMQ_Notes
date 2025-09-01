Day 1: Hello World (Producer → Queue → Consumer)

Producer: sends a message to a queue.

Queue: like a mailbox, stores messages.

Consumer: listens to the queue and processes messages.

👉 Flow: Producer → Queue → Consumer

🔑 Key code:

channel.assertQueue("hello");
channel.sendToQueue("hello", Buffer.from("Hello World"));
channel.consume("hello", (msg) => console.log(msg.content.toString()));


✅ Use case: sending a simple notification.


📌 Day 2: Work Queues (Competing Consumers)

Many consumers can listen to the same queue.

Messages are shared among them (load balancing).

Prevents overloading one consumer.

🔑 Key code:

channel.prefetch(1); // give 1 task at a time
channel.ack(msg);    // manually acknowledge task


✅ Use case: Assigning ride requests to multiple captains (one ride per captain).


📌 Day 3: Exchanges

Exchanges decide how messages are routed to queues.

1. Direct Exchange

Routes message to queue with exact routing key.

Example:

key = error → goes to error_queue.

key = info → goes to info_queue.

✅ Use case: separate logs → error logs, info logs.


2. Fanout Exchange

Broadcasts to all queues, ignoring key.

Everyone listening gets the message.

✅ Use case: ride completion → notify user, captain, analytics.

3. Topic Exchange

Routes by patterns in the key (dot-separated words).

Wildcards:

* = one word

# = zero or more words

Example:

ride.* → matches ride.new, ride.update.

ride.cancelled.# → matches ride.cancelled.user, ride.cancelled.captain.

✅ Use case: flexible routing (different services for ride events).


Day 4: Persistence

By default → messages/queues disappear after RabbitMQ restarts.
We need durable queues + persistent messages for reliability.

1. Durable Queue
channel.assertQueue("task_queue", { durable: true });

2. Persistent Message
channel.sendToQueue("task_queue", Buffer.from(msg), { persistent: true });


👉 Together = messages survive broker restart.

✅ Use case: don’t lose ride requests/payments if server crashes.