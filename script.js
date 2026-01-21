const express = require('express')
const cors = require('cors')
const axios = require('axios')

const username = '1csync'
const password = 'aCRE1zwmneeR'
const url = 'http://10.1.25.44/Zup/hs/personnel/movements?BeginDate=19.01.2026&EndDate=20.01.2026&Event=0&FIO=&Department=0'
const port = 1488
const authString = `${username}:${password}`;
const base64Auth = Buffer.from(authString).toString('base64');


const app = express()

const corsOptions = {
    origin: '*'
  };
  
  app.use(cors(corsOptions));

app.get('/vacationersAndAbsentees', (req, res) => {
    axios.get(url, {
            headers: {
                Authorization: `Basic ${base64Auth}`
            }
        })
    .then((response) => {
        res.send(response.data)
    })
    .catch((reject) => {
        res.send("Data is denided")
    })

});


app.listen(port, () => {
  console.log(`APIServer is running on http://10.1.2.8:${port}`);
});