const express = require('express')
const http = require('http')
const socketIO = require('socket.io')
const cors = require('cors')

const app = express()

const server = http.createServer(app)
const io = socketIO(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
})

app.use(cors('*'))
app.use(express.json())


app.post('/send', (req, res) => {
    const message = req.body.message
    console.log({message});
    
    io.emit('pushNotification', {
        message
    })
    res.status(200).send({
        message: 'Message sent.'
    })

    io.on('connection', (socket) => {
        console.log('Connect');
        socket.on('disconnect', () => {
            console.log('Disconnect');
            
        })
    })
})

server.listen (3002, () => {
    console.log('Server is running on 3002');
})