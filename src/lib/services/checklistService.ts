import type { Checklist, ChecklistItem } from '$lib/types/checklist';

export const checklistService = {
	async listChecklists(): Promise<Checklist[]> {
		return [];
	},

	async createChecklist(tripId: string, title: string): Promise<Checklist> {
		return {
			id: crypto.randomUUID(),
			tripId,
			title,
			items: [],
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString()
		};
	},

	async addItem(checklistId: string, label: string): Promise<ChecklistItem> {
		return {
			id: crypto.randomUUID(),
			checklistId,
			label,
			isPacked: false,
			forgottenCount: 0
		};
	}
};
