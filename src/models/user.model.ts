import { Document, Schema, model } from 'mongoose';

export interface IUser extends Document {
	_id: string;
	name: string;
	email: string;
	phone: string;
	password: string;
	location: {
		latitude: number;
		longitude: number;
	};
	role: 'passenger' | 'driver';
	createdAt: Date;
	updatedAt: Date;
}

export const UserSchema = new Schema<IUser>(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, trim: true, unique: true },
		phone: { type: String, required: true, trim: true, unique: true },
		password: { type: String, required: true, trim: true },
		location: {
			type: Object,
			required: true,
			default: { latitude: 0, longitude: 0 },
		},
		role: { type: String, required: true, enum: ['passenger', 'driver'] },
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

UserSchema.index({ email: 1 });
UserSchema.index({ phone: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ createdAt: 1 });
UserSchema.index({ updatedAt: 1 });

export const UserModel = model<IUser>('User', UserSchema);
