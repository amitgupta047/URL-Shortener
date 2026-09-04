const { getUser } = require("../service/auth");

async function ristrictToLoggedinOnly(req , res , next) {
    const userUid = req.cookies?.uid;

    if(!userUid) return res.redirect('/login');

    const user = getUser(userUid);
    if(!user) return res.redirectcld('/login');

    req.user = user;
    next();
}

async function checkAuth(req , res , next) {
    const userUid = req.cookies?.uid;
    const user = getUser(userUid);

    req.user = user;
    next();
}

module.exports = { 
    ristrictToLoggedinOnly,
    checkAuth
}