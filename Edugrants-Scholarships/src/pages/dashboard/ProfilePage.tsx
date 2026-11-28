import { useState, type ChangeEvent } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, PlusCircle, Save, Upload } from 'lucide-react';
import { useForm, type Resolver } from 'react-hook-form';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import {
  studentProfileSchema,
  type StudentProfileFormValues,
} from '@/schemas/profile.schema';
import { useAppStore } from '@/store/useAppStore';
import type { InstitutionType } from '@/types/scholarship';
import { calculatePercentage } from '@/utils/eligibility';

export function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [reqModalOpen, setReqModalOpen] = useState(false);
  const [reqName, setReqName] = useState('');
  const [reqType, setReqType] = useState<InstitutionType>('Government School');
  const [reqArea, setReqArea] = useState('');

  const profile = useAppStore((s) => s.studentProfile);
  const institutions = useAppStore((s) => s.institutions);
  const updateProfile = useAppStore((s) => s.updateStudentProfile);
  const requestInstitution = useAppStore((s) => s.requestInstitution);

  const {
    register,
    watch,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<StudentProfileFormValues>({
    resolver: zodResolver(studentProfileSchema) as Resolver<StudentProfileFormValues>,
    defaultValues: {
      fullName: profile.fullName,
      dateOfBirth: profile.dateOfBirth,
      gender: profile.gender,
      phone: profile.phone,
      email: profile.email,
      address: profile.address,
      district: profile.district,
      tehsil: profile.tehsil,
      guardianName: profile.guardianName,
      guardianContact: profile.guardianContact,
      guardianOccupation: profile.guardianOccupation,
      dependentsCount: profile.dependentsCount,
      familyIncomeRange: profile.familyIncomeRange,
      monthlyFamilyIncomePkr: profile.monthlyFamilyIncomePkr,
      financialSupportNeed: profile.financialSupportNeed,
      bio: profile.bio,
      schoolOrCollege: profile.schoolOrCollege,
      institutionType: profile.institutionType,
      currentClass: profile.currentClass,
      academicSession: profile.academicSession,
      boardOfEducation: profile.boardOfEducation,
      previousClass: profile.previousClass,
      previousExamDetails: profile.previousExamDetails,
      rollNumber: profile.rollNumber,
      studyStream: profile.studyStream,
      obtainedMarks: profile.obtainedMarks,
      totalMarks: profile.totalMarks,
      grade: profile.grade,
      attendancePercent: profile.attendancePercent,
      isOrphan: profile.isOrphan,
      isRegularStudent: profile.isRegularStudent,
      alreadyReceivingStipend: profile.alreadyReceivingStipend,
      preferredScholarshipType: profile.preferredScholarshipType,
    },
  });

  const watchedObtained = watch('obtainedMarks');
  const watchedTotal = watch('totalMarks');
  const currentPct = calculatePercentage(
    Number(watchedObtained) || 0,
    Number(watchedTotal) || 1,
  );

  const onSubmit = (values: StudentProfileFormValues) => {
    const initials = values.fullName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    updateProfile({
      ...values,
      avatarInitials: initials || 'ST',
    });
    setEditing(false);
  };

  const handleAvatarUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateProfile({ avatarUrl: url });
  };

  const handleRequestInstitution = () => {
    if (!reqName.trim() || !reqArea.trim()) return;
    requestInstitution({
      institutionName: reqName.trim(),
      type: reqType,
      area: reqArea.trim(),
    });
    setReqName('');
    setReqArea('');
    setReqModalOpen(false);
  };

  return (
    <DashboardLayout
      title="Student Profile (Classes 9–12)"
      subtitle="Personal, academic, marks, and student support information for D.I. Khan scholarships."
    >
      <div className="space-y-6">
        <Card className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#2F80ED] to-[#69B3F0] text-xl font-extrabold text-white shadow-md">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  {profile.avatarInitials}
                </div>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold text-[#14213D]">
                  {profile.fullName}
                </h2>
                <Badge variant="blue">{profile.currentClass}</Badge>
                <Badge variant="success">
                  {profile.obtainedMarks}/{profile.totalMarks} ({currentPct}%)
                </Badge>
              </div>
              <p className="text-sm text-[#64748B]">
                {profile.schoolOrCollege} · {profile.studyStream}
              </p>
              <label className="mt-1.5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#2F80ED] hover:underline">
                <Upload className="h-3.5 w-3.5" />
                <span>Change Photo (Demo)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <Button
            variant={editing ? 'outline' : 'primary'}
            size="sm"
            onClick={() => {
              if (editing) reset();
              setEditing((prev) => !prev);
            }}
            leftIcon={<Pencil className="h-4 w-4" />}
          >
            {editing ? 'Cancel Editing' : 'Edit Profile'}
          </Button>
        </Card>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <h3 className="text-lg font-bold text-[#14213D]">
              1. Personal Information
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Input
                label="Full Name"
                disabled={!editing}
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <Input
                label="Date of Birth"
                type="date"
                disabled={!editing}
                error={errors.dateOfBirth?.message}
                {...register('dateOfBirth')}
              />
              <Select
                label="Gender"
                disabled={!editing}
                error={errors.gender?.message}
                options={[
                  { label: 'Male', value: 'Male' },
                  { label: 'Female', value: 'Female' },
                  { label: 'Prefer not to say', value: 'Prefer not to say' },
                ]}
                {...register('gender')}
              />
              <Input
                label="Phone Number"
                disabled={!editing}
                error={errors.phone?.message}
                {...register('phone')}
              />
              <Input
                label="Email Address"
                disabled={!editing}
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Guardian / Parent Name"
                disabled={!editing}
                error={errors.guardianName?.message}
                {...register('guardianName')}
              />
              <Input
                label="Guardian Contact"
                disabled={!editing}
                error={errors.guardianContact?.message}
                {...register('guardianContact')}
              />
              <Input
                label="District"
                disabled={!editing}
                error={errors.district?.message}
                {...register('district')}
              />
              <Input
                label="Tehsil"
                disabled={!editing}
                error={errors.tehsil?.message}
                {...register('tehsil')}
              />
            </div>
            <div className="mt-4">
              <Input
                label="Home Address (Dera Ismail Khan)"
                disabled={!editing}
                error={errors.address?.message}
                {...register('address')}
              />
            </div>
          </Card>

          {/* Academic Information */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#14213D]">
                2. Academic Information (Classes 9–12)
              </h3>
              <button
                type="button"
                onClick={() => setReqModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#2F80ED] hover:underline"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                <span>School/College missing? Request to add</span>
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Select
                label="Current Class"
                disabled={!editing}
                error={errors.currentClass?.message}
                options={[
                  { label: 'Class 9', value: 'Class 9' },
                  { label: 'Class 10', value: 'Class 10' },
                  { label: 'Class 11', value: 'Class 11' },
                  { label: 'Class 12', value: 'Class 12' },
                ]}
                {...register('currentClass')}
              />
              <Select
                label="School / College (D.I. Khan Directory)"
                disabled={!editing}
                error={errors.schoolOrCollege?.message}
                options={institutions.map((i) => ({
                  label: i.name,
                  value: i.name,
                }))}
                {...register('schoolOrCollege')}
              />
              <Input
                label="Institution Type"
                disabled={!editing}
                error={errors.institutionType?.message}
                {...register('institutionType')}
              />
              <Input
                label="Academic Session"
                disabled={!editing}
                error={errors.academicSession?.message}
                {...register('academicSession')}
              />
              <Input
                label="Board of Education"
                disabled={!editing}
                error={errors.boardOfEducation?.message}
                {...register('boardOfEducation')}
              />
              <Input
                label="Study Group / Stream"
                disabled={!editing}
                error={errors.studyStream?.message}
                {...register('studyStream')}
              />
              <Input
                label="Previous Class"
                disabled={!editing}
                error={errors.previousClass?.message}
                {...register('previousClass')}
              />
              <Input
                label="Previous Exam Details"
                disabled={!editing}
                error={errors.previousExamDetails?.message}
                {...register('previousExamDetails')}
              />
              <Input
                label="Roll Number"
                disabled={!editing}
                error={errors.rollNumber?.message}
                {...register('rollNumber')}
              />
              <Input
                label="Obtained Marks"
                type="number"
                disabled={!editing}
                error={errors.obtainedMarks?.message}
                {...register('obtainedMarks')}
              />
              <Input
                label="Total Marks"
                type="number"
                disabled={!editing}
                error={errors.totalMarks?.message}
                {...register('totalMarks')}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Grade"
                  disabled={!editing}
                  error={errors.grade?.message}
                  {...register('grade')}
                />
                <div className="rounded-xl bg-[#F5F9FF] p-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    Percentage
                  </p>
                  <p className="text-lg font-extrabold text-[#2F80ED]">
                    {currentPct}%
                  </p>
                </div>
              </div>
              <Input
                label="Attendance %"
                type="number"
                disabled={!editing}
                error={errors.attendancePercent?.message}
                {...register('attendancePercent')}
              />
            </div>
          </Card>

          {/* Student Support Information */}
          <Card>
            <h3 className="text-lg font-bold text-[#14213D]">
              3. Student Support Information
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Collected only when required for need-based or financial support
              eligibility.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Select
                label="Family Income Range"
                disabled={!editing}
                error={errors.familyIncomeRange?.message}
                options={[
                  { label: 'Under PKR 25,000 / month', value: 'Under PKR 25,000 / month' },
                  { label: 'PKR 25,000 – 45,000 / month', value: 'PKR 25,000 – 45,000 / month' },
                  { label: 'PKR 45,000 – 75,000 / month', value: 'PKR 45,000 – 75,000 / month' },
                  { label: 'Above PKR 75,000 / month', value: 'Above PKR 75,000 / month' },
                ]}
                {...register('familyIncomeRange')}
              />
              <Input
                label="Exact Monthly Income (PKR)"
                type="number"
                disabled={!editing}
                error={errors.monthlyFamilyIncomePkr?.message}
                {...register('monthlyFamilyIncomePkr')}
              />
              <Input
                label="Guardian Occupation"
                disabled={!editing}
                error={errors.guardianOccupation?.message}
                {...register('guardianOccupation')}
              />
              <Input
                label="Number of Dependents"
                type="number"
                disabled={!editing}
                error={errors.dependentsCount?.message}
                {...register('dependentsCount')}
              />
              <Input
                label="Financial Support Need"
                disabled={!editing}
                error={errors.financialSupportNeed?.message}
                {...register('financialSupportNeed')}
              />
              <Select
                label="Preferred Scholarship Type"
                disabled={!editing}
                error={errors.preferredScholarshipType?.message}
                options={[
                  { label: 'Merit-based', value: 'Merit-based' },
                  { label: 'Need-based', value: 'Need-based' },
                  { label: 'Merit and need-based', value: 'Merit and need-based' },
                  { label: 'Educational fee support', value: 'Educational fee support' },
                  { label: 'Books and educational materials', value: 'Books and educational materials' },
                  { label: 'Student support', value: 'Student support' },
                ]}
                {...register('preferredScholarshipType')}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-6 pt-2 text-sm text-[#14213D]">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  disabled={!editing}
                  className="h-4 w-4 rounded border-[#CBD5E1]"
                  {...register('isRegularStudent')}
                />
                <span>Regular Enrolled Student</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  disabled={!editing}
                  className="h-4 w-4 rounded border-[#CBD5E1]"
                  {...register('isOrphan')}
                />
                <span>Orphan (Fatherless) Student</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  disabled={!editing}
                  className="h-4 w-4 rounded border-[#CBD5E1]"
                  {...register('alreadyReceivingStipend')}
                />
                <span>Already Receiving Another Full Stipend</span>
              </label>
            </div>

            {editing && (
              <div className="mt-6 flex justify-end gap-3 border-t border-[#E5EAF2] pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    reset();
                    setEditing(false);
                  }}
                >
                  Discard
                </Button>
                <Button
                  type="submit"
                  isLoading={isSubmitting}
                  leftIcon={<Save className="h-4 w-4" />}
                >
                  Save Profile
                </Button>
              </div>
            )}
          </Card>
        </form>
      </div>

      <Modal
        open={reqModalOpen}
        onClose={() => setReqModalOpen(false)}
        title="Request Missing D.I. Khan Institution"
        description="Submit your school or college name for admin directory review (Demo)."
        size="sm"
      >
        <div className="space-y-4">
          <Input
            label="School / College Name"
            placeholder="e.g., Govt. High School Kirri Khasor"
            value={reqName}
            onChange={(e) => setReqName(e.target.value)}
          />
          <Select
            label="Institution Type"
            value={reqType}
            onChange={(e) => setReqType(e.target.value as InstitutionType)}
            options={[
              { label: 'Government School', value: 'Government School' },
              { label: 'Private School', value: 'Private School' },
              { label: 'Government College', value: 'Government College' },
              { label: 'Private College', value: 'Private College' },
              { label: 'Higher Secondary School', value: 'Higher Secondary School' },
              { label: 'Technical / Commerce', value: 'Technical / Commerce' },
            ]}
          />
          <Input
            label="Area / Tehsil in D.I. Khan"
            placeholder="e.g., Paharpur / Paroa / City"
            value={reqArea}
            onChange={(e) => setReqArea(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setReqModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRequestInstitution}>Submit Request</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
