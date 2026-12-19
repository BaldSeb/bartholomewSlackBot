import { App } from "@slack/bolt";
import dotenv from "dotenv";

dotenv.config();
 
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.command("/meow-me", async ({ ack, respond }) => {
    await ack();
    await respond("Meow! :yay2:");
});

app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Hey :3, <@${event.user}>! :yay:`);
    }
});

(async () => {
    await app.start(process.env.PORT || 3000);
    app.logger.info("Slack bot running!");
})();
