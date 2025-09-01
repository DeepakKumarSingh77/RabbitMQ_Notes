const amqp = require("amqplib");

async function consumer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "hello";
  await channel.assertQueue(queue, { durable: false });

  console.log("🚦 Waiting for messages...");

  channel.consume(queue, (msg) => {
    console.log("📥 Received:", msg.content.toString());
    channel.ack(msg);
  });
}

consumer().catch(console.error);
