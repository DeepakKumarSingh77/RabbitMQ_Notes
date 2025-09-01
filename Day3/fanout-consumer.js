const amqp = require("amqplib");

async function consumer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "ride_events";
  await channel.assertExchange(exchange, "fanout", { durable: false });

  // Each consumer gets its own temporary queue
  const q = await channel.assertQueue("", { exclusive: true });

  console.log("🚦 Waiting for ride events...");

  // Bind queue to fanout exchange
  channel.bindQueue(q.queue, exchange, "");

  // Listen for messages
  channel.consume(
    q.queue,
    (msg) => {
      console.log("📥 Received:", msg.content.toString());
    },
    { noAck: true }
  );
}

consumer().catch(console.error);
