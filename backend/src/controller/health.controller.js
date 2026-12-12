async function healthCheck(req, res) {
    try {
        res.status(200).json({
            status: "ok",
            service: "NovaBank API",
            timestamp: new Date().toISOString()
        })
        
    } catch (error) {
        res.status(500).json({
            status: "failed",
            service: "NovaBank API",
            timestamp: new Date().toISOString()
        })
    }
}

module.exports = {healthCheck}