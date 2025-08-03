const express = require('express');
const app = express();
// const userRouter=express.router();
const port = 3000;
const jwt = require('jsonwebtoken');
app.use(express.json());
const secret = 'ghdjxucdjbdhsj'; // Replace with a strong, random key

function authentication(req, res, next) {
    const authheader = req.headers.authorization;
    console.log(req.headers);

    if (!authheader) {
        let err = new Error('You are not authenticated!');
        res.setHeader('WWW-Authenticate', 'Basic');
        err.status = 401;
        return next(err)
    }

    const auth = authheader.split(" ")[1]
    console.log(auth)
    const decode = jwt.verify(
        auth, secret, {algorithm: "HS256"}
    )
    console.log(decode)
    next()
}

// First step is the authentication of the client

// app.use(express.static(path.join(__dirname, 'public')));





// For parsing application/x-www-form-urlencoded
// app.use(express.urlencoded({ extended: true }));
users = []

app.get('/', (req, res) => {
    res.send("Well come to Shoju Solutions");
})

app.post('/createUser', (req, res) => {
    // const userName=req.body.userName;
    // users.append(user)
    // console.log(userName)
    console.log(req.body.userName)

    const { userName, password, firstName, lastName } = req.body;
    const newUser = {
        userName: userName,
        password: password,
        firstName: firstName,
        lastName: lastName
    }
    for (let user of users) {
        if (user.userName === userName) {
            res.json({
                "msg": "Already UserName is exist Please user different",
                "status": "400 account not created"
            })
            return;
        }
    }
    users.push(newUser);

    res.json({
        "msg": `congratulations Your Account is created ${userName}`,
        "status": "200 account created"
    })
})
app.post('/login', (req, res) => {
    const { userName, password } = req.body;
    for (let user of users) {
        if (user.userName == userName && user.password == password) {

            const payload = {
                user: userName,
                pass: password,
                admin: true,
                iat: Math.floor(Date.now() / 1000) - 30,
                exp: Math.floor(Date.now() / 1000) + (60 * 60) // Expires in 1 hour
            };

            

            const token = jwt.sign(payload, secret, { algorithm: 'HS256' });

            console.log(` the token generated is ${token}`);

            res.json({
                "msg": `Login succsessfull ${userName}`,
                "status": "200 login",
                "token":`${token}`
            })
            return;
        }
    }
    res.json({
        "msg": `incorect credentials ${userName}`,
        "status": "400 incorrect data"
    })

})
app.get("/dashboard",authentication,(req,res)=>{
    const userName=req.body.userName;
    for(let user of users){
        if(user.userName===userName){
            res.json({
                user:user,
                status:"200 authorised user"
            })
            return;
        }
    }
    res.json({
        msg:"no user found with this name",
        status:"200 page not found"
    })
})
app.listen(port, () => {
    console.log(`The app is listening on the port:${port}`);
});