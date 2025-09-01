const amqp = require("amqplib");

async function producer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "direct_logs";
  const msg = process.argv[2] || "Hello Logs!";
  const severity = process.argv[3] || "info"; // routing key

  // Create direct exchange
  await channel.assertExchange(exchange, "direct", { durable: false });

  // Send message with routing key
  channel.publish(exchange, severity, Buffer.from(msg));

  console.log(`📤 Sent '${msg}' with key '${severity}'`);

  await channel.close();
  await connection.close();
}

producer().catch(console.error);
