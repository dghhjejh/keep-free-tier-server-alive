import cron from "cron";
import axios from "axios";

const apiClient = axios.create(
    {
        baseURL: "https://a26-equipes-ul-eq-01-api.onrender.com",
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json'
        }
    }
)
const pingFunction = async () => {
    try {
        const promise = await apiClient.get("");
        const status = promise.status;
        if (status === 200){
            console.log("Ping successful");
        } else {
            console.log("Ping failed", status)
        }
    } catch(error) {
        console.error("Ping error: ", error)
    }
}

const job = new cron.CronJob("*/14 * * * *", pingFunction);

job.start();