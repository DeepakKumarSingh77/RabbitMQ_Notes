const amqp = require("amqplib");

async function consumer(severity) {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "direct_logs";
  await channel.assertExchange(exchange, "direct", { durable: false });

  // Create a temporary queue (auto-delete when consumer exits)
  const q = await channel.assertQueue("", { exclusive: true });

  console.log(`🚦 Waiting for '${severity}' logs...`);

  // Bind queue to exchange with the routing key
  channel.bindQueue(q.queue, exchange, severity);

  // Consume messages
  channel.consume(
    q.queue,
    (msg) => {
      console.log(`📥 Received [${severity}] : ${msg.content.toString()}`);
    },
    { noAck: true }
  );
}

// Get severity from command line, default = info
const severity = process.argv[2] || "info";
consumer(severity).catch(console.error);
