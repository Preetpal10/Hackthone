import { CitizenProfile, ProfileCompletenessResult } from '../types';

export function calculateAgeFromDob(dateOfBirth: string): number | null {
  if (!dateOfBirth || !/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    return null;
  }
  const dob = new Date(`${dateOfBirth}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  if (age < 0 || age > 120) return null;
  return age;
}

export function detectSensitiveIdPattern(text: string): string | null {
  if (!text) return null;
  const trimmed = text.trim();
  // 12-digit Aadhaar pattern (spaced or unspaced)
  if (/\b\d{4}\s?\d{4}\s?\d{4}\b/.test(trimmed)) {
    return 'Aadhaar-like 12-digit number detected. For your privacy, never enter actual Aadhaar numbers.';
  }
  // 10-character PAN pattern (5 letters, 4 digits, 1 letter)
  if (/\b[A-Z]{5}\d{4}[A-Z]\b/i.test(trimmed)) {
    return 'PAN-like 10-character identifier detected. Never enter actual PAN numbers.';
  }
  // Indian Passport pattern (1 letter followed by 7 digits)
  if (/\b[A-Z]\d{7}\b/i.test(trimmed)) {
    return 'Passport-number-like sequence detected. Never enter actual passport numbers.';
  }
  return null;
}

export function evaluateProfileCompleteness(profile: CitizenProfile): ProfileCompletenessResult {
  const coreFields: {
    key: keyof CitizenProfile;
    label: string;
    section: 'Basic' | 'Residential' | 'Additional';
    isFilled: boolean;
  }[] = [
    { key: 'fullName', label: 'Full Name', section: 'Basic', isFilled: profile.fullName.trim().length >= 2 },
    {
      key: 'dateOfBirth',
      label: 'Date of Birth',
      section: 'Basic',
      isFilled: calculateAgeFromDob(profile.dateOfBirth) !== null,
    },
    { key: 'nationality', label: 'Nationality', section: 'Basic', isFilled: profile.nationality.trim().length > 0 },
    { key: 'preferredLanguage', label: 'Preferred Language', section: 'Basic', isFilled: Boolean(profile.preferredLanguage) },
    { key: 'state', label: 'State / UT', section: 'Residential', isFilled: profile.state.trim().length > 0 },
    { key: 'district', label: 'District', section: 'Residential', isFilled: profile.district.trim().length > 0 },
    { key: 'cityVillage', label: 'City / Village', section: 'Residential', isFilled: profile.cityVillage.trim().length > 0 },
    { key: 'pinCode', label: 'PIN Code (6 digits)', section: 'Residential', isFilled: /^\d{6}$/.test(profile.pinCode.trim()) },
    { key: 'occupation', label: 'Occupation', section: 'Additional', isFilled: profile.occupation.trim().length > 0 },
    {
      key: 'applyingFor',
      label: 'Applicant / Beneficiary Selection',
      section: 'Additional',
      isFilled:
        profile.applyingFor === 'self' ||
        (profile.applyingFor === 'other' && profile.relationshipWithBeneficiary.trim().length > 0),
    },
  ];

  const optionalFields: { key: keyof CitizenProfile; label: string; reason: string; isFilled: boolean }[] = [
    {
      key: 'fatherName',
      label: "Father's Name",
      reason: 'Used on Caste Certificate lineage records, Form 49A PAN, and Passport.',
      isFilled: profile.fatherName.trim().length > 0,
    },
    {
      key: 'motherName',
      label: "Mother's Name",
      reason: 'Used on Passport and state certificate family verification.',
      isFilled: profile.motherName.trim().length > 0,
    },
    {
      key: 'gender',
      label: 'Gender',
      reason: 'Helps pre-check form consistency for Passport, PAN, and Driving Licence.',
      isFilled: profile.gender.trim().length > 0,
    },
    {
      key: 'educationLevel',
      label: 'Education Level',
      reason: 'Determines Passport Non-ECR (Class 10th pass) vs ECR category guidance.',
      isFilled: profile.educationLevel.trim().length > 0,
    },
    {
      key: 'incomeSource',
      label: 'Income Source',
      reason: 'Tailors supporting income proof checklists for Income Certificate & OBC Non-Creamy Layer.',
      isFilled: profile.incomeSource.trim().length > 0,
    },
  ];

  const filledCoreCount = coreFields.filter((f) => f.isFilled).length;
  const totalCoreCount = coreFields.length;
  const percentage = Math.round((filledCoreCount / totalCoreCount) * 100);

  return {
    percentage,
    filledCoreCount,
    totalCoreCount,
    missingCoreFields: coreFields
      .filter((f) => !f.isFilled)
      .map(({ key, label, section }) => ({ key, label, section })),
    missingOptionalFields: optionalFields
      .filter((f) => !f.isFilled)
      .map(({ key, label, reason }) => ({ key, label, reason })),
    calculatedAge: calculateAgeFromDob(profile.dateOfBirth),
  };
}

export function normalizePersonName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface NameComparisonResult {
  matchesExactly: boolean;
  isVariationOrAbbreviation: boolean;
  isMismatch: boolean;
  reason: string;
}

export function comparePersonNames(profileName: string, docName: string): NameComparisonResult {
  const cleanA = normalizePersonName(profileName);
  const cleanB = normalizePersonName(docName);
  if (!cleanA || !cleanB) {
    return { matchesExactly: false, isVariationOrAbbreviation: false, isMismatch: false, reason: '' };
  }
  if (cleanA === cleanB) {
    return { matchesExactly: true, isVariationOrAbbreviation: false, isMismatch: false, reason: 'Exact match' };
  }

  const tokensA = cleanA.split(' ');
  const tokensB = cleanB.split(' ');

  // Initial / abbreviation detection: e.g. "rahul sharma" vs "rahul s"
  if (tokensA[0] === tokensB[0]) {
    if (tokensA.length !== tokensB.length) {
      return {
        matchesExactly: false,
        isVariationOrAbbreviation: true,
        isMismatch: false,
        reason: 'Middle name or token count differs between profile and document.',
      };
    }
    const lastA = tokensA[tokensA.length - 1];
    const lastB = tokensB[tokensB.length - 1];
    if (lastA[0] === lastB[0] && (lastA.length === 1 || lastB.length === 1 || lastA !== lastB)) {
      return {
        matchesExactly: false,
        isVariationOrAbbreviation: true,
        isMismatch: false,
        reason: 'Abbreviated surname / initial detected (e.g. "S." vs full surname).',
      };
    }
    return {
      matchesExactly: false,
      isVariationOrAbbreviation: true,
      isMismatch: false,
      reason: 'First name matches, but surname or spelling differs.',
    };
  }

  return {
    matchesExactly: false,
    isVariationOrAbbreviation: false,
    isMismatch: true,
    reason: 'Full names do not match between Citizen Profile and document.',
  };
}
