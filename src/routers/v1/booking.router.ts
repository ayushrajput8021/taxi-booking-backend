import express from 'express';

const bookingRouter = express.Router();

bookingRouter.get('/', (req, res) => {
	res.status(200).send('Booking');
});
bookingRouter.post('/', (req, res) => {
	res.status(200).send('Booking');
});

export default bookingRouter;
