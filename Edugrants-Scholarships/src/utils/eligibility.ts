import type { Scholarship } from '@/types/scholarship';
import type { StudentProfile } from '@/types/student';

export interface EligibilityEvaluation {
  eligible: boolean;
  reasonsPass: string[];
  reasonsFail: string[];
  missingRequiredDocs: string[];
  studentPercentage: number;
}

export function calculatePercentage(obtained: number, total: number): number {
  if (!total || total <= 0) return 0;
  return Math.round((obtained / total) * 10000) / 100;
}

export function evaluateStudentEligibility(
  profile: StudentProfile,
  scholarship: Scholarship,
): EligibilityEvaluation {
  const reasonsPass: string[] = [];
  const reasonsFail: string[] = [];
  const pct = calculatePercentage(profile.obtainedMarks, profile.totalMarks);

  // 1. Class level check (9, 10, 11, 12)
  if (scholarship.classLevels.includes(profile.currentClass)) {
    reasonsPass.push(`${profile.currentClass} matches eligible classes`);
  } else {
    reasonsFail.push(
      `Requires ${scholarship.classLevels.join(' or ')} (your current class is ${profile.currentClass})`,
    );
  }

  // 2. Marks / Percentage check
  if (pct >= scholarship.minPercentage) {
    reasonsPass.push(
      `Your marks (${profile.obtainedMarks}/${profile.totalMarks} = ${pct}%) meet the ${scholarship.minPercentage}% minimum`,
    );
  } else {
    reasonsFail.push(
      `Minimum ${scholarship.minPercentage}% marks required (your current marks: ${pct}%)`,
    );
  }

  // 3. Institution eligibility check
  if (
    scholarship.institutionCategory === 'All D.I. Khan Institutions' ||
    scholarship.eligibleInstitutions.includes(profile.schoolOrCollege)
  ) {
    reasonsPass.push(`Your institution (${profile.schoolOrCollege}) is eligible`);
  } else if (scholarship.institutionCategory === 'Girls Institutions') {
    if (profile.gender === 'Female') {
      reasonsPass.push('Meets female student requirement');
    } else {
      reasonsFail.push('This program is reserved for female students in girls institutions');
    }
  } else {
    reasonsFail.push(
      `Targeted to ${scholarship.institutionScope} (check institution list for "${profile.schoolOrCollege}")`,
    );
  }

  // 4. Regular enrollment & attendance
  if (profile.isRegularStudent) {
    reasonsPass.push('Enrolled as a regular student in District Dera Ismail Khan');
  } else {
    reasonsFail.push('Private / non-regular candidates are not eligible');
  }

  if (profile.attendancePercent >= 75) {
    reasonsPass.push(`Attendance (${profile.attendancePercent}%) meets the 75% baseline`);
  } else {
    reasonsFail.push(
      `Attendance must be at least 75% (current: ${profile.attendancePercent}%)`,
    );
  }

  // 5. Financial criteria check
  if (scholarship.maxMonthlyIncomePkr !== null) {
    if (profile.monthlyFamilyIncomePkr <= scholarship.maxMonthlyIncomePkr) {
      reasonsPass.push(
        `Monthly family income (PKR ${profile.monthlyFamilyIncomePkr.toLocaleString()}) is within the PKR ${scholarship.maxMonthlyIncomePkr.toLocaleString()} limit`,
      );
    } else {
      reasonsFail.push(
        `Family monthly income (PKR ${profile.monthlyFamilyIncomePkr.toLocaleString()}) exceeds PKR ${scholarship.maxMonthlyIncomePkr.toLocaleString()} limit`,
      );
    }
  }

  // 6. Orphan check if scholarship specifically requires orphan status
  if (
    scholarship.eligibilityTags.includes('Orphan / Special Support') &&
    !profile.isOrphan
  ) {
    reasonsFail.push('Reserved specifically for orphan (fatherless) students');
  }

  // 7. Duplicate full stipend rule
  if (profile.alreadyReceivingStipend) {
    reasonsFail.push(
      'Students already holding another full government/institutional stipend are excluded',
    );
  }

  // 8. Required documents check (dynamic per scholarship)
  const uploadedValidCategories = new Set(
    profile.documents
      .filter((d) => d.status !== 'Rejected')
      .map((d) => d.category),
  );
  const missingRequiredDocs = scholarship.requiredDocuments
    .filter((req) => req.requirement === 'Required')
    .filter((req) => !uploadedValidCategories.has(req.category))
    .map((req) => req.label);

  return {
    eligible: reasonsFail.length === 0,
    reasonsPass,
    reasonsFail,
    missingRequiredDocs,
    studentPercentage: pct,
  };
}
