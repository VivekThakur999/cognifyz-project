const Queue = require("bull");

const weatherQueue = new Queue("weatherQueue", {
    redis: {
        host: "127.0.0.1",
        port: 6379
    }
});

weatherQueue.process(async (job) => {

    console.log("Processing weather job for:", job.data.city);

});

module.exports = weatherQueue;