const express = require('express');
const app = express();
const dotenv = require('dotenv');
const http = require('http')
const server = http.createServer(app);
const {intilializeSocket} = require('./config/sockets');
const { registerSocketHandlers } = require('./handlers/socketHandler');
intilializeSocket(server);
registerSocketHandlers();
dotenv.config();



app.use(express.static(`${__dirname}/public`));

app.get('/', (req, res)=>{
    res.sendFile(`index.html`);
})


server.listen(process.env.PORT|| 8000, ()=>{  
    console.log(`Server is running on port ${process.env.PORT || 8000}`);
})