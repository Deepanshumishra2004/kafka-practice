import { kafka } from "./client.js";
const group = process.argv[2];
async function init() {
    const consumer = kafka.consumer({
        groupId: group
    });
    await consumer.connect();
    await consumer.subscribe({
        topics: ['rider-updated'],
        fromBeginning: true
    });
    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log(`${group}: ${topic} : PART: ${partition} :`, message.value?.toString());
        }
    });
}
init();
// docker run -p 9092:9092 `
// -e KAFKA_ZOOKEEPER_CONNECT=192.168.31.134:2181 `
// -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://192.168.31.134:9092 `
// -e KAFKA_LISTENERS=PLAINTEXT://0.0.0.0:9092 `
// -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 `
// confluentinc/cp-kafka:7.4.0
// docker run -p 2181:2181 zookeeper
//# sourceMappingURL=consumer.js.map