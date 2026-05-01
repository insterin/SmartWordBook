const http = require('http')

const data = JSON.stringify({ word: 'example' })

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/mimo',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
}

const req = http.request(options, res => {
  let d = ''
  res.on('data', c => d += c)
  res.on('end', () => {
    console.log('STATUS', res.statusCode)
    console.log(d)
  })
})

req.on('error', e => console.error(e))
req.write(data)
req.end()
