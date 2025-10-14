let ioRef;
module.exports = function(io) {
  ioRef = io;
  io.on('connection', (socket) => {
    console.log('socket connected', socket.id);
    socket.on('joinOrder', orderId => {
      socket.join(orderId);
    });
    socket.on('leaveOrder', orderId => {
      socket.leave(orderId);
    });
    socket.on('disconnect', ()=> {});
  });
};

module.exports.emitOrderUpdate = function(orderId, payload){
  if (ioRef) ioRef.to(orderId).emit('orderUpdated', payload);
};
