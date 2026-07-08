export type TripStatus = 'draft' | 'active' | 'completed';

export interface Trip {
	id: string;
	userId: string;
	title: string;
	description: string;
	context: string;
	status: TripStatus;
	createdAt: string;
	updatedAt: string;
}
