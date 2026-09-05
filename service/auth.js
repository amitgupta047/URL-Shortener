const jwt = require('jsonwebtoken')
const secretKey = "Amit@76070"

function setUser(user){
    return jwt.sign({
        _id : user._id,
        email : user.email
    } , secretKey)
}

function getUser(token){

    if(!token)

    try {
        return jwt.verify(token , secretKey)
    } catch (error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser
}