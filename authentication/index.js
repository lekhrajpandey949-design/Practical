const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());

app.use(session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: false,
}));


const user= {
    username: "admin",
    password: "1234"
};


app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === user.username && password === user.password) {

        
        req.session.user = username;

        return res.send("Login Successful");
    }

    res.status(401).send("Invalid Credentials");
});

app.get("/dashboard", (req, res) => {

    if (!req.session.user) {
        return res.status(401).send("Unauthorized");
    }

    res.send(`Welcome ${req.session.user}`);
});
app.get("/logout", (req, res) => {

    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Error logging out");
        }

        res.send("Logged out successfully");
    });
});
app.listen(3000, () => {
    console.log("Server running ");
});
