const jwt = require('jsonwebtoken');
exports.authMiddleware = (req,res,next) => {
  const auth = req.headers.authorization || '';
  const token = auth.replace('Bearer ','') || req.cookies.token;
  if(!token) return res.status(401).json({ error: 'Unauthorized' });
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
    req.userId = data.id;
    next();
  }catch(err){
    return res.status(401).json({ error: 'Invalid token' });
  }
};
