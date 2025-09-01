const amqp = require("amqplib");

async function producer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "hello";
  const msg = "Hello RabbitMQ!";

  await channel.assertQueue(queue, { durable: false });
  channel.sendToQueue(queue, Buffer.from(msg));

  console.log("📤 Sent:", msg);

  await channel.close();
  await connection.close();
}

producer().catch(console.error);
