const amqp = require("amqplib");

async function producer() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "task_queue";
  await channel.assertQueue(queue, { durable: true });

  const msg = process.argv[2] || "Default task";
  channel.sendToQueue(queue, Buffer.from(msg), { persistent: true });

  console.log("📤 Sent:", msg);

  await channel.close();
  await connection.close();
}

producer().catch(console.error);
