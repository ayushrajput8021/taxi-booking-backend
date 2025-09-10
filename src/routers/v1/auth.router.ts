import express from 'express';

const authRouter = express.Router();

authRouter.post('/login', (req, res) => {
	res.status(200).send('Auth login');
});
authRouter.post('/register', (req, res) => {
	res.status(200).send('Auth register');
});

export default authRouter;
