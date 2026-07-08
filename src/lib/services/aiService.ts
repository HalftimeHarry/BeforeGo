import type { ChecklistItem } from '$lib/types/checklist';

export const aiService = {
	async generateChecklist(context: string): Promise<ChecklistItem[]> {
		void context;
		return [];
	}
};
