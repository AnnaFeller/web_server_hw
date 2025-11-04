import http from 'node:http'
import dotenv from 'dotenv'
dotenv.config()

const port = process.env.PORT || 3000 //если есть порт то ок если нет то врщьмем 3000

// // const server = http.createServer((req, res) => {
// //
// //     res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8'})
// //     res.end('<h1>Helloooooo!!<h1>')
// // })
//
//
// // const server = http.createServer((req, res) => {
// //     res.end((req.url)) //передаю через строку
// // })
//
//
// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
//         if(req.url === '/user'){
//         res.write('<h1>Helloo user!!</h1>')
//     }
//     if(req.url === '/group'){
//         res.write('<h1>Hello Group!!</h1>')
//     }
// })



const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' })
    if (req.url.startsWith('/?name=')) {
        const name = req.url.split('=')[1]
        res.write(` <h1>Hi ${name}</h1>`)
    }
})




server.listen(port, () => {
    console.log(`Listening on port ${port}. Press CTRL+C to stop`)
})