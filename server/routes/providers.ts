import { RequestHandler } from "express";
import { mockProviders, mockMembers, allMembersForReassignment } from "@shared/mockData";

export const handleSearchProviders: RequestHandler = (req, res) => {
  const { firstName, lastName, npi } = req.query;

  let filtered = mockProviders;

  if (firstName) {
    const firstNameLower = (firstName as string).toLowerCase();
    filtered = filtered.filter((p) =>
      p.name.split(" ")[1]?.toLowerCase().includes(firstNameLower)
    );
  }

  if (lastName) {
    const lastNameLower = (lastName as string).toLowerCase();
    filtered = filtered.filter((p) =>
      p.name.split(" ")[2]?.toLowerCase().includes(lastNameLower) ||
      p.name.toLowerCase().endsWith(lastNameLower)
    );
  }

  if (npi) {
    const npiStr = (npi as string).toLowerCase();
    filtered = filtered.filter((p) =>
      p.npi.toLowerCase().includes(npiStr)
    );
  }

  res.json({
    results: filtered,
    count: filtered.length,
  });
};

export const handleGetProviderMembers: RequestHandler = (req, res) => {
  const { providerId } = req.params;

  const members = mockMembers.filter((m) => m.providerId === providerId);
  const provider = mockProviders.find((p) => p.id === providerId);

  res.json({
    provider,
    members,
  });
};

export const handleGetAllProviders: RequestHandler = (req, res) => {
  res.json({
    providers: mockProviders,
  });
};

export const handleReassignMember: RequestHandler = (req, res) => {
  const { memberId, fromProviderId, toProviderId, reason } = req.body;

  const member = allMembersForReassignment.find((m) => m.id === memberId);
  if (!member) {
    res.status(404).json({ error: "Member not found" });
    return;
  }

  const fromProvider = mockProviders.find((p) => p.id === fromProviderId);
  const toProvider = mockProviders.find((p) => p.id === toProviderId);

  if (!fromProvider || !toProvider) {
    res.status(404).json({ error: "Provider not found" });
    return;
  }

  res.json({
    success: true,
    reassignment: {
      memberId,
      memberName: member.name,
      fromProvider: fromProvider.name,
      toProvider: toProvider.name,
      reason: reason || "No reason provided",
      timestamp: new Date().toISOString(),
    },
  });
};
