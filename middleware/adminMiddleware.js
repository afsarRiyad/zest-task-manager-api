import jwt from "jsonwebtoken";

const adminMiddleware = (req, res, next) =>{
 try {
          const accessToken = req.headers.authorization?.split(" ")[1]
            if (!accessToken) {
                return res.status(401).json({
                                success: false,
                                message: "Access token is required. Please login first."
                            });
          }
       const decoded = jwt.verify(accessToken, process.env.JWT_SECRET)
       const {role} = decoded
        
        if(role != 'admin'){
             return res.status(403).json({
                success: false,
                message: "Unauthorized activity!"
                });
        }
        req.user = decoded
 
         next();
 } catch (error) {
    next(error)
 }
       
}

export default adminMiddleware