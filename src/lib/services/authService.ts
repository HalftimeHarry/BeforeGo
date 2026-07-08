import type { AuthSession, User } from '$lib/types/user';

const baseUrl = import.meta.env.PUBLIC_POCKETBASE_URL ?? '';

export const authService = {
	async login(email: string, _password: string): Promise<AuthSession> {
		return {
			token: 'placeholder-token',
			user: {
				id: 'placeholder-user',
				email,
				name: 'BeforeGo User',
				createdAt: new Date().toISOString(),
				updatedAt: new Date().toISOString()
			}
		};
	},

	async register(name: string, email: string, _password: string): Promise<User> {
		return {
			id: 'placeholder-user',
			email,
			name,
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString()
		};
	},

	async logout(): Promise<void> {
		return Promise.resolve();
	},

	getBaseUrl(): string {
		return baseUrl;
	}
};
