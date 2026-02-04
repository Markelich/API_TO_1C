const express = require('express')
const cors = require('cors')
const axios = require('axios')
require('dotenv').config({ path: '.env' });

const PERSONNEL_MOVEMENTS = process.env.PERSONNEL_MOVEMENTS
const VACATIONERS_AND_ABSENTEES = process.env.VACATIONERS_AND_ABSENTEES
const AUTH = process.env.AUTH
const HOST = process.env.HOST
const PORT = process.env.PORT


const app = express()

const corsOptions = {
    origin: '*'
  };
  
app.use(cors(corsOptions));




app.get('/personalMovements/:BeginDate/:EndDate', async (req, res) => {
    const { BeginDate, EndDate } = req.params
    const filter = `?BeginDate=${BeginDate}&EndDate=${EndDate}&Event=0&FIO=&Department=0`
    console.log(filter)
    await GetAPI(PERSONNEL_MOVEMENTS, req, res, filter)
})

app.get('/vacationersAndAbsentees', async (req, res) => {
    const filter = `?FIO=0&Department=0`
    await GetAPI(VACATIONERS_AND_ABSENTEES, req, res, filter)
})




const GetAPI = async (url, req, res, filter) => {
    try{
        const response = await axios.get(`${url}${filter}`, {
            headers: { 
                'Authorization': `Basic ${AUTH}`
            }
        })
        res.send(response.data)
    }
    catch (error) {
        res.send(error.data)
    }
}



app.listen(PORT, () => {
  console.log(`APIServer is running on http://${HOST}:${PORT}`);
})