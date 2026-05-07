

const aiService = require("../services/ai.service");

module.exports.getReview = async (req, res) => {
    try {
        const code = req.body.code;

        if (!code) {
            return res.status(400).send("Code is required");
        }

        const response = await aiService(code);

        res.status(200).send(response);

    } catch (error) {
        console.log("AI ERROR:", error.message);

        // Handle quota error specifically
        if (error.status === 429) {
            return res.status(429).json({
                error: "AI quota exceeded. Try again later."
            });
        }

        res.status(500).json({
            error: "Something went wrong in AI service"
        });
    }
};