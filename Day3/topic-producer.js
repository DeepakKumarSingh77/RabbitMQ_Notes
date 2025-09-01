const amqp = require("amqplib");

async function producer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "ride_topic";
  const msg = process.argv[2] || "Hello from topic!";
  const key = process.argv[3] || "ride.new"; // routing key

  await channel.assertExchange(exchange, "topic", { durable: false });

  channel.publish(exchange, key, Buffer.from(msg));
  console.log(`📤 Sent '${msg}' with key '${key}'`);

  await channel.close();
  await connection.close();
}

producer().catch(console.error);
