const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const connectDB = require('./config/db')
const User = require('./model/User')



const Student = require('./model/Student.model')
const protect = require('./middleware/auth.middleware')

const app = express()
app.use(express.json())

/* =====================
   MongoDB CONNECT
===================== */
connectDB()

const users = [
  {
    id: 1,
    name: "Ali",
    age: 18,
    image: "https://randomuser.me/api/portraits/men/1.jpg"
  },
  {
    id: 2,
    name: "Vali",
    age: 20,
    image: "https://randomuser.me/api/portraits/men/2.jpg"
  },
  {
    id: 3,
    name: "Hasan",
    age: 22,
    image: "https://randomuser.me/api/portraits/men/3.jpg"
  },
  {
    id: 4,
    name: "Husan",
    age: 19,
    image: "https://randomuser.me/api/portraits/men/4.jpg"
  },
  {
    id: 5,
    name: "Aziz",
    age: 21,
    image: "https://randomuser.me/api/portraits/men/5.jpg"
  },
  {
    id: 6,
    name: "Sardor",
    age: 23,
    image: "https://randomuser.me/api/portraits/men/6.jpg"
  },
  {
    id: 7,
    name: "Bekzod",
    age: 18,
    image: "https://randomuser.me/api/portraits/men/7.jpg"
  },
  {
    id: 8,
    name: "Jasur",
    age: 24,
    image: "https://randomuser.me/api/portraits/men/8.jpg"
  },
  {
    id: 9,
    name: "Temur",
    age: 20,
    image: "https://randomuser.me/api/portraits/men/9.jpg"
  },
  {
    id: 10,
    name: "Oybek",
    age: 22,
    image: "https://randomuser.me/api/portraits/men/10.jpg"
  }
];

/* =====================
   AUTH – REGISTER
===================== */
app.post('/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body

        // 🔎 validation
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Barcha maydonlar shart' })
        }

        const exists = await User.findOne({ email })
        if (exists) {
            return res.status(400).json({ message: 'Email band' })
        }

        // 🔐 password hash
        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        })

        res.status(201).json({
            message: 'Ro‘yxatdan o‘tildi',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

/* =====================
   AUTH – LOGIN
===================== */
app.post('/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: 'Email va password shart' })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: 'Email yoki password xato' })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: 'Email yoki password xato' })
        }

        const token = jwt.sign(
            { id: user._id },
            'SECRET_KEY',
            { expiresIn: '1d' }
        )

        res.json({
            message: 'Login muvaffaqiyatli',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

app.get("/users", (req, res) => {
    res.status(200).json({users})
})

app.get('/students', protect, async (req, res) => {
    try {
        const students = await Student.find()
        res.json(students)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})


// app.post('++', protect, async (req, res) => {
//     try {
//         const student = new Student(req.body)
//         const savedStudent = await student.save()
//         res.status(201).json(savedStudent)
//     } catch (error) {
//         res.status(400).json({ message: error.message })
//     }
// })


/* =====================
   SERVER START
===================== */
const PORT = 5000
app.listen(PORT, () => {
    console.log(`🚀 Server ${PORT} portda ishlayapti`)
})