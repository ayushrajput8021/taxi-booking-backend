import express from 'express';

const passengerRouter = express.Router();

passengerRouter.get('/bookings', (req, res) => {
	res.status(200).send('Driver bookings');
});
passengerRouter.post('/location', (req, res) => {
	res.status(200).send('Passenger location');
});

passengerRouter.post('/feedback/:bookingId', (req, res) => {
	res.status(200).send('Passenger feedback');
});

export default passengerRouter;
