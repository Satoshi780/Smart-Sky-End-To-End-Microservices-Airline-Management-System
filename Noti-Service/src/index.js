const express=require('express');

const {ServerConfig ,Logger, Queue}=require('./config');
const apiRoutes=require('./routes');
const mailsender = require('./config/email-config');

const app=express();

// Enable CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api',apiRoutes);
app.listen(ServerConfig.PORT,async() => {
    console.log(`Successfully started the server on PORT: ${ServerConfig.PORT}`);
    // Connect to RabbitMQ and start consuming messages
    await Queue.connectQueue();
});