require("dotenv").config();

const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();

const PORT = process.env.PORT || 3000;



// ==========================================
// EMAIL CONFIGURATION
// ==========================================

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// ==========================================
// MIDDLEWARE
// ==========================================

// Allow the server to receive JSON data
app.use(express.json());

// Allow the server to receive form data
app.use(express.urlencoded({ extended: true }));

// Serve the assets folder
app.use("/assets", express.static(path.join(__dirname, "assets")));

// Serve all website files
app.use(express.static(__dirname));


// ==========================================
// HOMEPAGE
// ==========================================

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});


app.post("/api/contact", async (req, res) => {

    try {

        const {
            firstName,
            lastName,
            email,
            service,
            message,
            consent
        } = req.body;


        // Check required information

        if (
            !firstName ||
            !lastName ||
            !email ||
            !service ||
            !message ||
            !consent
        ) {

            return res.status(400).json({

                success: false,

                message: "Please complete all required fields."

            });

        }


        // Show enquiry inside terminal

        console.log("NEW CAREEREDGE ENQUIRY");

        console.log({
            firstName,
            lastName,
            email,
            service,
            message,
            consent
        });


        // Send enquiry to Gmail

        await transporter.sendMail({

            from: process.env.EMAIL_USER,

            to: process.env.EMAIL_USER,

            replyTo: email,

            subject: `New CareerEdge Enquiry - ${service}`,

            text: `
New enquiry received from the CareerEdge ResumePro website.

First Name: ${firstName}
Last Name: ${lastName}
Email: ${email}
Service Required: ${service}

Message:
${message}
            `

        });


        // Send successful response to website

        return res.status(200).json({

            success: true,

            message: "Thank you. Your confidential enquiry has been received successfully."

        });


    } catch (error) {

        console.error("CONTACT FORM ERROR:", error);

        return res.status(500).json({

            success: false,

            message: "We could not send your enquiry at this time. Please try again later."

        });

    }

});

// ==========================================
// START SERVER
// ==========================================

const server = app.listen(PORT, () => {
    console.log(
        `CareerEdge ResumePro server is running on port ${PORT}`
    );
});

server.on("error", (error) => {
    console.error("SERVER ERROR:", error);
});