const amqp = require("amqplib");

async function worker() {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "task_queue";
  await channel.assertQueue(queue, { durable: true });

  // Prefetch ensures fair dispatch (don’t overload one worker)
  channel.prefetch(1);

  console.log("🚦 Worker waiting for tasks...");

  channel.consume(queue, async (msg) => {
    const task = msg.content.toString();
    console.log("📥 Received:", task);

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("✅ Done:", task);
    channel.ack(msg);
  });
}

worker().catch(console.error);
