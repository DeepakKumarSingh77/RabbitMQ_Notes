const amqp = require("amqplib");

async function producer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "ride_events";
  const msg = process.argv[2] || "Ride Completed!";

  // Declare fanout exchange
  await channel.assertExchange(exchange, "fanout", { durable: false });

  // Publish message (routing key ignored in fanout)
  channel.publish(exchange, "", Buffer.from(msg));

  console.log(`📤 Sent: '${msg}'`);

  await channel.close();
  await connection.close();
}

producer().catch(console.error);

