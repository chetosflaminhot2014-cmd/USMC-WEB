const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

// Render proporciona process.env.PORT automáticamente
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir la página web desde la carpeta principal de USMC-WEB
app.use(express.static(path.join(__dirname, "..")));

// Health check
app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "USMC server is online."
    });
});

// Recibir postulaciones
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

        // Comprobar campos obligatorios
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
                    value: String(discord),
                    inline: true
                },
                {
                    name: "SAMP USERNAME",
                    value: String(samp),
                    inline: true
                },
                {
                    name: "AGE",
                    value: String(age),
                    inline: true
                },
                {
                    name: "DIVISION",
                    value: String(division),
                    inline: true
                },
                {
                    name: "WHY DO YOU WANT TO JOIN?",
                    value: String(reason),
                    inline: false
                },
                {
                    name: "PREVIOUS ROLEPLAY EXPERIENCE",
                    value: String(experience),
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

        // Comprobar webhook
        if (!process.env.DISCORD_WEBHOOK_URL) {
            console.error(
                "DISCORD_WEBHOOK_URL is not configured."
            );

            return res.status(500).json({
                success: false,
                message: "Discord webhook is not configured."
            });
        }

        // Enviar postulación a Discord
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

        // Comprobar respuesta de Discord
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

        console.log(
            `New USMC application received from ${discord}`
        );

        return res.json({
            success: true
        });

    } catch (error) {
        console.error("Server error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
});

// Ruta principal
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "..", "index.html")
    );
});

// Iniciar servidor
app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `USMC server running on port ${PORT}`
    );
});