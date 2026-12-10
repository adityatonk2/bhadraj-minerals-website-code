export const STATUSES = ["New", "Contacted", "Quoted", "Won", "Lost"] as const;
export type EnquiryStatus = (typeof STATUSES)[number];

export interface EnquiryNote {
  at: string;
  text: string;
}

export interface Enquiry {
  id: string;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  mineral: string;
  quantity: string;
  message: string;
  status: EnquiryStatus;
  notes: EnquiryNote[];
}
