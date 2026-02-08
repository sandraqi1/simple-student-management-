const EventEmitter = require('events');
class Logger extends EventEmitter {}
const logger = new Logger();
//Listen for events
logger.on('log',(message)=>{console.log('LOG:',message);
});
module.exports = logger;