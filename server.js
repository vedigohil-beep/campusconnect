// server.js
// ===========================
// Dialogflow Webhook (Node.js + Express)
// Author: [Your Name]
// Deployable on Render.com
// ===========================

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Root route for testing
app.get("/", (req, res) => {
  res.send("🤖 Dialogflow Webhook is running successfully!");
});

// Main webhook route
app.post("/webhook", (req, res) => {
  const intentName = req.body.queryResult.intent.displayName;
  const params = req.body.queryResult.parameters;

  console.log(`🔹 Received intent: ${intentName}`);
  console.log("🧾 Parameters:", params);

  let response = {};

  // --- Intent handling logic ---
  switch (intentName) {
    case "greeting":
      response = {
        fulfillmentMessages: [
          { text: { text: ["Hello! How can I assist you today? 😊"] } },
        ],
      };
      break;

    case "campus_events":
      response = {
        fulfillmentMessages: [
          {
            card: {
              title: "🎉 TechFest 2025",
              subtitle:
                "Join us for coding, robotics, and innovation challenges!",
              imageUri:
                "https://upload.wikimedia.org/wikipedia/commons/1/10/Tech_event.jpg",
              buttons: [
                {
                  text: "View Details",
                  postback: "https://campushelper.edu/techfest",
                },
              ],
            },
          },
        ],
      };
      break;

    case "course_details":
      const course = params["course_name"];
      response = {
        fulfillmentMessages: [
          {
            text: {
              text: [
                `The ${course} program focuses on practical learning and innovation.`,
              ],
            },
          },
        ],
      };
      break;

    case "admission_info":
      response = {
        fulfillmentMessages: [
          {
            text: {
              text: [
                "You can apply online at our admissions portal: https://campushelper.edu/admissions",
              ],
            },
          },
          {
            quickReplies: {
              title: "Need more help?",
              quickReplies: ["Eligibility", "Fee Structure", "Contact Office"],
            },
          },
        ],
      };
      break;

    case "contact_support":
      response = {
        fulfillmentMessages: [
          {
            text: {
              text: [
                "You can reach our helpdesk at support@campushelper.edu or call +91 98765 43210.",
              ],
            },
          },
        ],
      };
      break;

    default:
      response = {
        fulfillmentMessages: [
          { text: { text: ["I'm not sure how to handle that yet. 🤔"] } },
        ],
      };
  }

  res.json(response);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Webhook server running on port ${PORT}`));
