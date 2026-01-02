const amqp = require('amqplib');

 async function start() {
        
         
            try{
                connection = await amqp.connect('amqp://rabbitmq');
                channel = await connection.createChannel();

                await channel.assertQueue('task_created');
                console.log('Notiification Service Connected to RabbitMQ');
                // break;
                channel.consume('task_created', (msg) => {  
                    const task = JSON.parse(msg.content.toString());
                     console.log('Received task created message:', task.title);
                    console.log('Received task created message:', task);
                    channel.ack(msg);
                }, { noAck: true });
                 
            }catch(err){
            console.error('Error connecting to RabbitMQ:', err);
            
        }
    
 

}

start();