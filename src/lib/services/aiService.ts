import type { ChecklistItem } from '$lib/types/checklist';

export const aiService = {
	async generateChecklist(_context: string): Promise<ChecklistItem[]> {
		return [];
	}
};
