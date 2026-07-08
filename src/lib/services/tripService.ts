import type { Trip } from '$lib/types/trip';

export const tripService = {
	async listTrips(): Promise<Trip[]> {
		return [];
	},

	async getTrip(_id: string): Promise<Trip | null> {
		return null;
	},

	async createTrip(input: Pick<Trip, 'title' | 'description' | 'context'>): Promise<Trip> {
		return {
			id: crypto.randomUUID(),
			userId: 'placeholder-user',
			title: input.title,
			description: input.description,
			context: input.context,
			status: 'draft',
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString()
		};
	}
};
