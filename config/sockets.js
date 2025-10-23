const {Server}= require("socket.io");
let ioInstnce = null;

function intilializeSocket(server) {
    if(!ioInstnce){
        ioInstnce = new Server(server);
    }
    return ioInstnce;
}

function getSocketInstance() {
    if(!ioInstnce){
        throw new Error("Socket.io instance not initialized. Call intilializeSocket first.");
    }

    return ioInstnce;
}

module.exports = {intilializeSocket, getSocketInstance};