import http from 'node:http'
import dotenv from 'dotenv'
dotenv.config()

const port = process.env.PORT || 3000

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
    if (req.url.startsWith('/?name=')) {
        const name = req.url.split('=')[1]
        res.end(` <h1>Hi ${name}</h1>`)
    }
})

server.listen(port, () => {
    console.log(`Listening on port ${port}. Press CTRL+C to stop`)
})