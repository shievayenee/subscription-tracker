const errorMiddleware= (err, req, res, next) => {
    try{
        let error={...err};
        error.message=err.message;
        console.error(err);
        if(err.name== 'Casterror'){
            const meessage='resource not found';
            error=new Error(message);
            error.statusCode=404;
    }
        if(err.code==11000){
            const message='duplicate field value entered';
            error=new Error(message);
            error.statuscode=400;
        }
        res.status(error.statuscode||500).json({success:false,error:error.message||'server error'});   

} catch(error){
    next(error);

}
};
export default errorMiddleware;