// The incorporated company that runs the Lab (confirmed by the founder on 24 November 2026).
// Edit this one value if the registered name differs; every public mention reads it.
// Kept free of imports and environment reads so client components can use it.
export const labLegalName = "Swapnil Sahoo Learning Lab Private Limited";

/**
 * What a company shows on its website. Copy these from the Certificate of Incorporation and the
 * founder's own decisions. null means the founder has not supplied it yet: never guess one.
 */
export type CompanyDetails = {
  cin: string | null;
  registeredOffice: string | null;
  telephone: string | null;
  /** Name and designation of the person who handles questions and complaints. */
  grievanceContact: string | null;
};

export const labCompanyDetails: CompanyDetails = {
  cin: null,
  registeredOffice: null,
  telephone: null,
  grievanceContact: null,
};
