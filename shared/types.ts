export interface Provider {
  id: string;
  name: string;
  specialty: string;
  location: string;
  npi: string;
  memberCount: number;
}

export interface Member {
  id: string;
  memberId: string;
  name: string;
  status: "Active" | "Pending" | "Inactive";
  providerId: string;
}

export interface SearchParams {
  firstName?: string;
  lastName?: string;
  npi?: string;
}

export interface ReassignmentPayload {
  memberId: string;
  fromProviderId: string;
  toProviderId: string;
  reason?: string;
}
