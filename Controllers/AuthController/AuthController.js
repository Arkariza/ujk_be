const pool = require("../../Config/db")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
require("dotenv").config()

const jwtSecret = process.env.JWT_SECRET
if (!jwtSecret) throw new Error("JWT Kosong")

const SALT_ROUNDS = 12

module.exports = {
    register: async(req, res, next) =>{
        try{
            const{username, password} = req.body || {}
            const passwordStr = password?.toString()

            if(!username || !passwordStr){
                return res.status(400).json({message: "Nama, dan Password tidak boleh kosong"})
            } 
            if(passwordStr.length !==6){
                return res.status(400).json({message: "Password minimal 6 karakter"})
            }

            const hased = await bcrypt.hash(passwordStr, SALT_ROUNDS)

            const [hasilInsert] = await pool.query(
                `INSERT INTO users (username, password)
                VALUES (?, ?)`,
                [username, hased]
            )

            return res.status(201).json({message: "Data berhasil dibuat",
                id: hasilInsert.insertId
            })
        }catch(err){
            next(err)
        }
    },

    login: async(req, res, next) =>{
        try{
            const{username, password} = req.body

            if(!username || !password){
                return res.status(400).json({message:"Username Dan Password harus di isi"})
            }
            const usernameClean = username.trim()
            const passwordClean = String(password).trim()

            const [rows] = await pool.query(
                `SELECT id, username, password FROM users WHERE LOWER(username) = LOWER (?)`,
                [usernameClean]
            )

            if(rows.length ==0){
                return res.status(400).json({message:"Username salah"})
            }

            const user = rows[0]
            const match = await bcrypt.compare(passwordClean, user.password)
            if(!match){
                return res.status(400).json({message:"Password salah"})
            }

            const payload = {
                id: user.id,
                username: user.username
            }

            const token = jwt.sign(payload, jwtSecret, {expiresIn: "2h"})

            return res.json({
                message: "Login Sukses",
                token,
                user: {
                    id: user.id,
                    username: user.username
                }
            })
        }catch(err){
            next(err)
        }
    }
}