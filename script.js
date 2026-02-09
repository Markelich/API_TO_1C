const express = require('express')
const cors = require('cors')
const axios = require('axios')
require('dotenv').config({ path: '.env' });

const PERSONNEL_MOVEMENTS = process.env.PERSONNEL_MOVEMENTS
const VACATIONERS_AND_ABSENTEES = process.env.VACATIONERS_AND_ABSENTEES
const ALL_EMPLOYEES = process.env.ALL_EMPLOYEES 
const AUTH_PERSONNEL_MOVEMENTS_VACATIONERS_AND_ABSENTEES = process.env.AUTH_PERSONNEL_MOVEMENTS_VACATIONERS_AND_ABSENTEES
const AUTH_ALL_EMPLOYEES = process.env.AUTH_ALL_EMPLOYEES
const HOST = process.env.HOST
const PORT = process.env.PORT

const app = express(ALL_EMPLOYEES)

const corsOptions = {
    origin: '*'
  };
  
app.use(cors(corsOptions));



//перемещения сотрудников
app.get('/personalMovements/:BeginDate/:EndDate', async (req, res) => {
    const { BeginDate, EndDate } = req.params
    const filter = `?BeginDate=${BeginDate}&EndDate=${EndDate}&Event=0&FIO=&Department=0`
    console.log(filter)
    await GetAPI(PERSONNEL_MOVEMENTS, req, res, filter, AUTH_PERSONNEL_MOVEMENTS_VACATIONERS_AND_ABSENTEES)
})

//отсутствия сотрудников
app.get('/vacationersAndAbsentees', async (req, res) => {
    const filter = `?FIO=0&Department=0`
    await GetAPI(VACATIONERS_AND_ABSENTEES, req, res, filter, AUTH_PERSONNEL_MOVEMENTS_VACATIONERS_AND_ABSENTEES)
})

//все сотрудники
app.get('/allEmployees', async (req, res) => {
    const filter = ""
    await GetAPI(ALL_EMPLOYEES, req, res, filter, AUTH_ALL_EMPLOYEES)
});




const GetAPI = async (url, req, res, filter, auth) => {
    try{
        const response = await axios.get(`${url}${filter}`, {
            headers: { 
                'Authorization': `Basic ${auth}`
            }
        })
        console.log(url)
        res.send(response.data)
        
    }
    catch (error) {
        console.log(111)
        res.send(error.data)
    }
}



app.listen(PORT, () => {
  console.log(`APIServer is running on http://${HOST}:${PORT}`);
})