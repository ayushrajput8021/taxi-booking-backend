import { Document, model, Schema } from 'mongoose';

export interface IBooking extends Document {
	_id: string;
	passengerId: string;
	driverId: string | null;
	source: {
		latitude: number;
		longitude: number;
	};
	destination: {
		latitude: number;
		longitude: number;
	};
	fare: number;
	status: 'pending' | 'accepted' | 'completed' | 'cancelled';
	rating: number | null;
	feedback: string | null;
	createdAt: Date;
	updatedAt: Date;
}

export const BookingSchema = new Schema<IBooking>(
	{
		passengerId: { type: String, required: true, ref: 'User' },
		driverId: { type: String, required: true, default: null, ref: 'User' },
		source: { type: Object, required: true },
		destination: { type: Object, required: true },
		fare: { type: Number, required: true, default: 0 },
		status: {
			type: String,
			required: true,
			enum: ['pending', 'accepted', 'completed', 'cancelled'],
		},
		rating: { type: Number, required: true, default: 0 },
		feedback: { type: String, required: true, default: null },
	},
	{
		timestamps: true,
		versionKey: false,
		toJSON: {
			transform: (_, ret) => {
				delete (ret as any).__v;
				ret.id = ret._id.toString();
				delete (ret as any)._id;
			},
		},
	}
);

BookingSchema.index({ passengerId: 1 });
BookingSchema.index({ driverId: 1 });
BookingSchema.index({ status: 1 });
BookingSchema.index({ createdAt: 1 });
BookingSchema.index({ updatedAt: 1 });

export const BookingModel = model<IBooking>('Booking', BookingSchema);
