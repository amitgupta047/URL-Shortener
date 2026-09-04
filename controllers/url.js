const shortid = require("shortid");
const URL = require("../models/url.js");

async function handleCreateUrl(req, res) {
    const body = req.body;

    if (!body || !body.url) {
        return res.status(400).json({
            error: "URL is required!"
        });
    }

    const shortId = shortid.generate();

    const result = await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visitHistory: [],
        createdBy: req.user._id
    });


    return res.render('home',{
        id: shortId,
        
    });
}

async function handleGetVisitUrl(req , res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({TotalClick : result.visitHistory.length})
}

module.exports = {
    handleCreateUrl,
    handleGetVisitUrl
};