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

export const mockProviders: Provider[] = [
  {
    id: "1",
    name: "Dr. Alicia Ramos",
    specialty: "Primary Care",
    location: "Boston, MA",
    npi: "1423567890",
    memberCount: 8,
  },
  {
    id: "2",
    name: "Dr. Marco Chen",
    specialty: "Cardiology",
    location: "Cambridge, MA",
    npi: "1987654321",
    memberCount: 5,
  },
  {
    id: "3",
    name: "Dr. Priya Shah",
    specialty: "Dermatology",
    location: "Somerville, MA",
    npi: "1678902345",
    memberCount: 6,
  },
  {
    id: "4",
    name: "Dr. Ethan Brooks",
    specialty: "Pediatrics",
    location: "Newton, MA",
    npi: "1056789234",
    memberCount: 7,
  },
  {
    id: "5",
    name: "Dr. Sofia Martinez",
    specialty: "Oncology",
    location: "Boston, MA",
    npi: "1123456789",
    memberCount: 4,
  },
  {
    id: "6",
    name: "Dr. Liam O'Neill",
    specialty: "Orthopedics",
    location: "Quincy, MA",
    npi: "1765432198",
    memberCount: 5,
  },
  {
    id: "7",
    name: "Dr. Naomi Park",
    specialty: "Endocrinology",
    location: "Boston, MA",
    npi: "1456789023",
    memberCount: 3,
  },
  {
    id: "8",
    name: "Dr. Omar Farouk",
    specialty: "Psychiatry",
    location: "Cambridge, MA",
    npi: "1543298765",
    memberCount: 6,
  },
];

export const mockMembers: Member[] = [
  {
    id: "m1",
    memberId: "M-104582",
    name: "James Carter",
    status: "Active",
    providerId: "1",
  },
  {
    id: "m2",
    memberId: "M-104739",
    name: "Ava Johnson",
    status: "Active",
    providerId: "1",
  },
  {
    id: "m3",
    memberId: "M-103214",
    name: "Lucas Nguyen",
    status: "Pending",
    providerId: "1",
  },
  {
    id: "m4",
    memberId: "M-102908",
    name: "Sophia Patel",
    status: "Active",
    providerId: "1",
  },
  {
    id: "m5",
    memberId: "M-100567",
    name: "Michael Brown",
    status: "Inactive",
    providerId: "1",
  },
  {
    id: "m6",
    memberId: "M-101234",
    name: "Emily Davis",
    status: "Active",
    providerId: "1",
  },
  {
    id: "m7",
    memberId: "M-102891",
    name: "David Wilson",
    status: "Active",
    providerId: "1",
  },
  {
    id: "m8",
    memberId: "M-103456",
    name: "Isabella Martinez",
    status: "Pending",
    providerId: "1",
  },
  {
    id: "m9",
    memberId: "M-104001",
    name: "Daniel Lee",
    status: "Active",
    providerId: "2",
  },
  {
    id: "m10",
    memberId: "M-104567",
    name: "Olivia Garcia",
    status: "Active",
    providerId: "2",
  },
  {
    id: "m11",
    memberId: "M-105012",
    name: "Henry Taylor",
    status: "Inactive",
    providerId: "2",
  },
  {
    id: "m12",
    memberId: "M-105234",
    name: "Charlotte Anderson",
    status: "Active",
    providerId: "2",
  },
  {
    id: "m13",
    memberId: "M-105789",
    name: "Benjamin Thomas",
    status: "Active",
    providerId: "2",
  },
];

export const allMembersForReassignment: Member[] = [
  ...mockMembers,
  {
    id: "m14",
    memberId: "M-106001",
    name: "Grace White",
    status: "Active",
    providerId: "3",
  },
  {
    id: "m15",
    memberId: "M-106234",
    name: "Jack Robinson",
    status: "Pending",
    providerId: "3",
  },
  {
    id: "m16",
    memberId: "M-106789",
    name: "Amelia Clark",
    status: "Active",
    providerId: "4",
  },
  {
    id: "m17",
    memberId: "M-107012",
    name: "Lucas Rodriguez",
    status: "Active",
    providerId: "4",
  },
];
