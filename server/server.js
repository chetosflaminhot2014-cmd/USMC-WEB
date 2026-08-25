const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post("/api/application", async (req, res) => {

    try {

        const {
            discord,
            samp,
            age,
            division,
            reason,
            experience
        } = req.body;

        if (
            !discord ||
            !samp ||
            !age ||
            !division ||
            !reason ||
            !experience
        ) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields."
            });
        }

        const embed = {
            title: "🇺🇸 USMC RECRUITMENT APPLICATION",

            description:
                "A new recruitment application has been received.",

            color: 0x66735f,

            fields: [
                {
                    name: "DISCORD USERNAME",
                    value: discord,
                    inline: true
                },
                {
                    name: "SAMP USERNAME",
                    value: samp,
                    inline: true
                },
                {
                    name: "AGE",
                    value: String(age),
                    inline: true
                },
                {
                    name: "DIVISION",
                    value: division,
                    inline: true
                },
                {
                    name: "WHY DO YOU WANT TO JOIN?",
                    value: reason,
                    inline: false
                },
                {
                    name: "PREVIOUS ROLEPLAY EXPERIENCE",
                    value: experience,
                    inline: false
                },
                {
                    name: "STATUS",
                    value: "🟡 PENDING",
                    inline: true
                }
            ],

            footer: {
                text: "USMC • Cali Roleplay Recruitment"
            },

            timestamp: new Date().toISOString()
        };

        const response = await fetch(
            process.env.DISCORD_WEBHOOK_URL,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    username: "USMC Recruitment",
                    embeds: [embed]
                })
            }
        );

        if (!response.ok) {

            console.error(
                "Discord error:",
                await response.text()
            );

            return res.status(500).json({
                success: false,
                message: "Discord webhook failed."
            });
        }

        res.json({
            success: true
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {

    console.log(
        `USMC server running on port ${PORT}`
    );

});