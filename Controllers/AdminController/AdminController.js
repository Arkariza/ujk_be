const pool = require("../../Config/db")
require("dotenv").config()

module.exports = {
    getSiswa: async (req, res, next) => {
        try {
            const [rows] = await pool.query("SELECT * FROM data_siswa")
            return res.status(200).json({ data: rows })
        } catch (err) {
            next(err)
        }
    },
    getSiswaById: async (req, res, next) => {
        try {
            const kd_siswa = (req.params && (req.params.kd_siswa || req.params.id)) || null
            if (!kd_siswa) {
                return res.status(400).json({ message: "ID diperlukan" })
            }

            const [rows] = await pool.query(
                "SELECT * FROM data_siswa WHERE kd_siswa = ?",
                [kd_siswa]
            )
            if (rows.length === 0) {
                return res.status(404).json({ message: "Data tidak ditemukan" })
            }
            return res.status(200).json({ data: rows[0] })
        } catch (err) {
            next(err)
        }
    },
    createSiswa: async (req, res, next) => {
        try {
            const { nm_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body || {}
            if (!nm_siswa || !alamat_siswa || !tgl_lahir || !jurusan) {
                return res.status(400).json({ message: "Data Harus Lengkap!" })
            }

            const [hasilInsert] = await pool.query(
                `INSERT INTO data_siswa (nm_siswa, alamat_siswa, tgl_lahir, jurusan)
                VALUES (?, ?, ?, ?)`,
                [nm_siswa, alamat_siswa, tgl_lahir, jurusan]
            )
            return res.status(200).json({
                message: "data berhasil dibuat",
                kd_siswa: hasilInsert.insertId
            })
        } catch (err) {
            next(err)
        }
    },
    editSiswa: async (req, res, next) => {
        try {
            const kd_siswa = (req.params && (req.params.kd_siswa || req.params.id)) || null
            const { nm_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body || {}
            if (!kd_siswa || !nm_siswa || !alamat_siswa || !tgl_lahir || !jurusan) {
                return res.status(400).json({ message: "Data Harus Lengkap!" })
            }

            const [result] = await pool.query(
                `UPDATE data_siswa SET nm_siswa = ?, alamat_siswa = ?, tgl_lahir = ?, jurusan = ?
                WHERE kd_siswa = ?`,
                [nm_siswa, alamat_siswa, tgl_lahir, jurusan, kd_siswa]
            )
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Data tidak ditemukan" })
            }
            return res.status(200).json({ message: "data berhasil diupdate" })
        } catch (err) {
            next(err)
        }
    },
    deleteSiswa: async (req, res, next) => {
        try {
            const kd_siswa = (req.params && (req.params.kd_siswa || req.params.id)) || null
            if (!kd_siswa) {
                return res.status(400).json({ message: "ID diperlukan untuk menghapus data" })
            }

            const [result] = await pool.query(
                `DELETE FROM data_siswa WHERE kd_siswa = ?`,
                [kd_siswa]
            )
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Data tidak ditemukan" })
            }
            return res.status(200).json({ message: "data berhasil dihapus" })
        } catch (err) {
            next(err)
        }
    }
}
