import { Kafka } from "kafkajs";
export const kafka = new Kafka({
    clientId: "my-app",
    brokers: ["192.168.31.134:9092"],
});
//# sourceMappingURL=client.js.map