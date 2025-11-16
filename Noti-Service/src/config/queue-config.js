const amqplib = require('amqplib');
const { MAILER } = require('./index');

let channel, connection;

async function connectQueue() {
    try {
        connection = await amqplib.connect('amqp://localhost:5672');
        channel = await connection.createChannel();
        await channel.assertQueue("noti-queue");
        console.log("Connected to RabbitMQ");
        
        // Start consuming messages
        consumeMessages();
    } catch (error) {
        console.log("Error connecting to RabbitMQ:", error);
    }
}

async function consumeMessages() {
    try {
        channel.consume("noti-queue", async (data) => {
            if (data) {
                const message = JSON.parse(data.content.toString());
                console.log("Received notification message:", message);
                
                try {
                    // Send email notification directly using MAILER
                    const emailConfig = {
                        from: 'airlinenoti228@gmail.com',
                        to: message.recipientEmail || 'abc123@gmail.com',
                        subject: 'Flight Booking Confirmation',
                        text: message.message || `Your booking (ID: ${message.bookingId}) has been confirmed!`
                    };
                    
                    console.log("Sending email to:", emailConfig.to);
                    
                    // Import MAILER here to avoid circular dependency
                    const mailer = require('./email-config');
                    await mailer.sendMail(emailConfig);
                    
                    console.log(`Email sent successfully for booking ${message.bookingId}`);
                    
                    // Acknowledge the message
                    channel.ack(data);
                } catch (emailError) {
                    console.log("Error sending email:", emailError);
                    console.log("Email error details:", emailError.message);
                    // Acknowledge anyway to prevent infinite retries
                    channel.ack(data);
                }
            }
        });
    } catch (error) {
        console.log("Error consuming messages:", error);
    }
}

module.exports = { connectQueue };
