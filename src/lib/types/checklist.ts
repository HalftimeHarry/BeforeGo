export interface ChecklistItem {
	id: string;
	checklistId: string;
	label: string;
	isPacked: boolean;
	forgottenCount: number;
}

export interface Checklist {
	id: string;
	tripId: string;
	title: string;
	items: ChecklistItem[];
	createdAt: string;
	updatedAt: string;
}
