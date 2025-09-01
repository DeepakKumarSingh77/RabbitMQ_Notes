const amqp = require("amqplib");

async function worker() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "task_queue";
  await channel.assertQueue(queue, { durable: true });

  channel.prefetch(1);
  console.log("🚦 Waiting for tasks...");

  channel.consume(queue, async (msg) => {
    const task = msg.content.toString();
    console.log("📥 Received:", task);

    await new Promise((r) => setTimeout(r, 2000)); // simulate work

    console.log("✅ Done:", task);
    channel.ack(msg);
  });
}

worker().catch(console.error);
