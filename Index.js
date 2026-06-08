const express = require("express")
const app = express()
const cors = require("cors")

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use(cors({
    origin: function (origin, callback){
        callback(null, true)
    },
    credentials: true
}))

const AdminRoute = require("./Routers/Admin.Route")
const AuthRoute = require("./Routers/User.Route")

app.use("/api/crud", AdminRoute)
app.use("/api/auth", AuthRoute)

app.get("/", (res, send) =>{
    res.send("udah jalan apinya")
})

const PORT =  process.env.PORT
app.listen(PORT, () =>{
    console.log(`http://localhost:${PORT}`)
})