export interface User {
	id: string;
	email: string;
	name: string;
	createdAt: string;
	updatedAt: string;
}

export interface AuthSession {
	token: string;
	user: User;
}
