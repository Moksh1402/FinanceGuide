const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const db = require("./db");

const app = express();

const PORT = 5000;

// JWT secret
const JWT_SECRET = "FINANCEGUIDE_SECRET_KEY";

// Middleware
app.use(cors());
app.use(express.json());


// ==========================================
// HOME / TEST ROUTE
// ==========================================

app.get("/", (req, res) => {
    res.json({
        message: "FinanceGuide Backend Running"
    });
});


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticateToken(req, res, next) {

    const authHeader = req.headers["authorization"];

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            error: "Access token required"
        });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {

        if (err) {
            return res.status(403).json({
                error: "Invalid or expired token"
            });
        }

        req.user = user;

        next();
    });
}


// ==========================================
// SIGNUP
// ==========================================

app.post("/signup", async (req, res) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (name, email, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [name, email, hashedPassword],
            (err, result) => {

                if (err) {

                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({
                            error: "Email already registered"
                        });
                    }

                    return res.status(500).json({
                        error: err.message
                    });
                }

                res.status(201).json({
                    message: "Signup successful",
                    userId: result.insertId
                });
            }
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Something went wrong"
        });
    }
});


// ==========================================
// LOGIN
// ==========================================

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required"
        });
    }

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], async (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        const user = results[0];

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({

            message: "Login successful",

            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    });
});


// ==========================================
// GET USER TRANSACTIONS
// ==========================================

app.get(
    "/transactions",
    authenticateToken,
    (req, res) => {

        const sql = `
            SELECT *
            FROM transactions
            WHERE user_id = ?
            ORDER BY transaction_date DESC
        `;

        db.query(
            sql,
            [req.user.id],
            (err, results) => {

                if (err) {
                    return res.status(500).json({
                        error: err.message
                    });
                }

                res.json(results);
            }
        );
    }
);


// ==========================================
// ADD USER TRANSACTION
// ==========================================

app.post(
    "/transactions",
    authenticateToken,
    (req, res) => {

        const {
            type,
            amount,
            reason,
            datetime
        } = req.body;


        let dbType;


        if (type === "earned") {

            dbType = "income";

        } else if (type === "invested") {

            dbType = "investment";

        } else if (type === "spent") {

            dbType = "expense";

        } else {

            return res.status(400).json({
                error: "Invalid transaction type"
            });
        }


        if (!amount || !reason || !datetime) {

            return res.status(400).json({
                error: "Amount, reason and date/time are required"
            });
        }


        const sql = `
            INSERT INTO transactions
            (
                user_id,
                type,
                amount,
                reason,
                transaction_date
            )
            VALUES (?, ?, ?, ?, ?)
        `;


        db.query(
            sql,
            [
                req.user.id,
                dbType,
                amount,
                reason,
                datetime
            ],
            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        error: err.message
                    });
                }


                res.status(201).json({

                    message: "Transaction added successfully",

                    id: result.insertId
                });
            }
        );
    }
);


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log(
        `Backend running on port ${PORT}`
    );

});