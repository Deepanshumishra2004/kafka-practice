import { kafka } from "./client.js";
async function init() {
    const admin = kafka.admin();
    console.log("admin connecting...");
    admin.connect();
    console.log("admin connectiion success...");
    console.log(`creating topic [rider-updated]`);
    await admin.createTopics({
        topics: [
            {
                topic: "rider-updated",
                numPartitions: 2
            },
        ]
    });
    console.log("topic created success [rider-updated]");
    console.log("Disconnecting admin..");
    await admin.disconnect();
}
init();
//# sourceMappingURL=index.js.map