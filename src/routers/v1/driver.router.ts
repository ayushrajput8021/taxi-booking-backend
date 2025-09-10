import express from 'express';

const driverRouter = express.Router();

driverRouter.get('/bookings', (req, res) => {
	res.status(200).send('Driver bookings');
});
driverRouter.post('/location', (req, res) => {
	res.status(200).send('Driver location');
});

export default driverRouter;
