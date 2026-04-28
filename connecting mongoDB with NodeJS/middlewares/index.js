function logReqRes(filename){
    return (req, res, next) =>{
        return (req, res, next) => {
    fs.appendFile(
        fileName,
        `\n${Date.now()}:${requestAnimationFrame.ip} ${requestAnimationFrame.method}: ${requestAnimationFrame.path}/n`, (err, data) => {
            next();
        }
    );
}
    }
}