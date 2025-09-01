const amqp = require("amqplib");

async function consumer(bindingKey) {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const exchange = "ride_topic";
  await channel.assertExchange(exchange, "topic", { durable: false });

  const q = await channel.assertQueue("", { exclusive: true });
  console.log(`🚦 Waiting for messages matching '${bindingKey}'`);

  channel.bindQueue(q.queue, exchange, bindingKey);

  channel.consume(
    q.queue,
    (msg) => {
      console.log(`📥 Received [${msg.fields.routingKey}] : ${msg.content.toString()}`);
    },
    { noAck: true }
  );
}

const key = process.argv[2] || "ride.*";
consumer(key).catch(console.error);
