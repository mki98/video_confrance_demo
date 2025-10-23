const {getSocketInstance} = require('../config/sockets');

function registerSocketHandlers(){


const io = getSocketInstance();

io.on('connection', (socket)=>{
    console.log('A user connected: ' + socket.id);

    socket.on('disconnect', ()=>{
        console.log('User ' + socket.id+ ' disconnected!');
    });

    socket.on('chat-message',(msg)=>{
        console.log('message:'+ msg)
    })
    
})
}
module.exports = {registerSocketHandlers};