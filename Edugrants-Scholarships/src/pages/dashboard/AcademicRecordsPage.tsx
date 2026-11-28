import { useMemo, useState } from 'react';
import { Award, Calculator, Plus, Trash2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { useAppStore } from '@/store/useAppStore';
import type { AcademicRecord } from '@/types/student';
import { calculatePercentage } from '@/utils/eligibility';

export function AcademicRecordsPage() {
  const profile = useAppStore((s) => s.studentProfile);
  const updateProfile = useAppStore((s) => s.updateStudentProfile);
  const addAcademicRecord = useAppStore((s) => s.addAcademicRecord);
  const deleteAcademicRecord = useAppStore((s) => s.deleteAcademicRecord);

  // Current live marks calculator
  const [obtained, setObtained] = useState(String(profile.obtainedMarks));
  const [total, setTotal] = useState(String(profile.totalMarks));
  const [grade, setGrade] = useState(profile.grade);
  const [rollNumber, setRollNumber] = useState(profile.rollNumber);
  const [board, setBoard] = useState(profile.boardOfEducation);

  // Add history modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [recClass, setRecClass] = useState<AcademicRecord['classLevel']>('Class 11');
  const [recYear, setRecYear] = useState('2026');
  const [recBoard, setRecBoard] = useState('BISE Dera Ismail Khan');
  const [recRoll, setRecRoll] = useState('');
  const [recObtained, setRecObtained] = useState('850');
  const [recTotal, setRecTotal] = useState('1100');
  const [recGrade, setRecGrade] = useState('A');

  const livePercentage = useMemo(
    () => calculatePercentage(Number(obtained) || 0, Number(total) || 1),
    [obtained, total],
  );

  const modalPercentage = useMemo(
    () => calculatePercentage(Number(recObtained) || 0, Number(recTotal) || 1),
    [recObtained, recTotal],
  );

  const handleSaveCurrentMarks = () => {
    const ob = Number(obtained) || 0;
    const tot = Number(total) || 1100;
    if (ob > tot) return;
    updateProfile({
      obtainedMarks: ob,
      totalMarks: tot,
      grade,
      rollNumber,
      boardOfEducation: board,
    });
  };

  const handleAddRecord = () => {
    const ob = Number(recObtained) || 0;
    const tot = Number(recTotal) || 1100;
    if (ob > tot || !recRoll.trim()) return;
    addAcademicRecord({
      id: `acad-${Date.now()}`,
      classLevel: recClass,
      academicYear: recYear,
      board: recBoard,
      rollNumber: recRoll.trim(),
      obtainedMarks: ob,
      totalMarks: tot,
      percentage: modalPercentage,
      grade: recGrade,
      resultStatus: 'Pass',
    });
    setRecRoll('');
    setAddModalOpen(false);
  };

  return (
    <DashboardLayout
      title="Marks & Academic Records (Classes 9–12)"
      subtitle="Enter your obtained and total marks to calculate percentage automatically across examination boards."
    >
      <div className="space-y-6">
        {/* Current Active Marks Card */}
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2F80ED]/10 text-[#2F80ED]">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#14213D]">
                  Active Examination Marks ({profile.currentClass})
                </h2>
                <p className="text-xs text-[#64748B]">
                  Formula: (Obtained Marks ÷ Total Marks) × 100 — e.g. 850 / 1100 = 77.27%
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-[#F5F9FF] px-5 py-2.5 text-right">
              <p className="text-[11px] font-semibold uppercase text-[#64748B]">
                Calculated Percentage
              </p>
              <p className="text-2xl font-extrabold text-[#2F80ED]">
                {livePercentage}%
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Input
              label="Obtained Marks"
              type="number"
              value={obtained}
              onChange={(e) => setObtained(e.target.value)}
            />
            <Input
              label="Total Marks"
              type="number"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
            />
            <Input
              label="Grade (Configurable)"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              placeholder="e.g., A1, A, B+"
            />
            <Input
              label="Roll Number"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
            <Input
              label="Examination Board"
              value={board}
              onChange={(e) => setBoard(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF2] pt-4">
            <p className="text-xs text-[#64748B]">
              Note: Different boards may use different grade thresholds; scholarship
              eligibility primarily evaluates your percentage.
            </p>
            <Button size="sm" onClick={handleSaveCurrentMarks}>
              Update Marks &amp; Recalculate Eligibility
            </Button>
          </div>
        </Card>

        {/* Academic History Table */}
        <Card>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#14213D]">
                <Award className="h-5 w-5 text-[#FFC928]" />
                Class 9–12 Academic History
              </h2>
              <p className="text-xs text-[#64748B]">
                Previous class and board examination results stored on your profile.
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => setAddModalOpen(true)}
              leftIcon={<Plus className="h-4 w-4" />}
            >
              Add Class Result
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-[#E5EAF2] bg-[#F5F9FF] text-xs font-bold uppercase text-[#64748B]">
                <tr>
                  <th className="px-4 py-3">Class</th>
                  <th className="px-4 py-3">Board / Exam</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3">Roll No.</th>
                  <th className="px-4 py-3">Marks</th>
                  <th className="px-4 py-3">Percentage</th>
                  <th className="px-4 py-3">Grade</th>
                  <th className="px-4 py-3 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF2]">
                {profile.academicHistory.map((rec) => (
                  <tr key={rec.id} className="hover:bg-[#F5F9FF]/50">
                    <td className="px-4 py-3.5 font-bold text-[#14213D]">
                      {rec.classLevel}
                    </td>
                    <td className="px-4 py-3.5 text-[#64748B]">{rec.board}</td>
                    <td className="px-4 py-3.5 text-[#14213D]">{rec.academicYear}</td>
                    <td className="px-4 py-3.5 font-mono text-xs text-[#64748B]">
                      {rec.rollNumber}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#14213D]">
                      {rec.obtainedMarks} / {rec.totalMarks}
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant="blue">{rec.percentage}%</Badge>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#16A34A]">
                      {rec.grade}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteAcademicRecord(rec.id)}
                        aria-label={`Delete ${rec.classLevel} record`}
                        className="cursor-pointer rounded-lg p-1.5 text-[#64748B] hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Class Result (Classes 8–12)"
        description="Percentage is calculated automatically from obtained and total marks."
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Class"
              value={recClass}
              onChange={(e) =>
                setRecClass(e.target.value as AcademicRecord['classLevel'])
              }
              options={[
                { label: 'Class 8', value: 'Class 8' },
                { label: 'Class 9', value: 'Class 9' },
                { label: 'Class 10', value: 'Class 10' },
                { label: 'Class 11', value: 'Class 11' },
                { label: 'Class 12', value: 'Class 12' },
              ]}
            />
            <Input
              label="Academic Year"
              value={recYear}
              onChange={(e) => setRecYear(e.target.value)}
            />
            <Input
              label="Board"
              value={recBoard}
              onChange={(e) => setRecBoard(e.target.value)}
            />
            <Input
              label="Roll Number"
              placeholder="e.g., 412890"
              value={recRoll}
              onChange={(e) => setRecRoll(e.target.value)}
            />
            <Input
              label="Obtained Marks"
              type="number"
              value={recObtained}
              onChange={(e) => setRecObtained(e.target.value)}
            />
            <Input
              label="Total Marks"
              type="number"
              value={recTotal}
              onChange={(e) => setRecTotal(e.target.value)}
            />
            <Input
              label="Grade"
              value={recGrade}
              onChange={(e) => setRecGrade(e.target.value)}
            />
            <div className="rounded-xl bg-[#F5F9FF] p-3">
              <p className="text-xs text-[#64748B]">Auto Percentage</p>
              <p className="text-xl font-extrabold text-[#2F80ED]">
                {modalPercentage}%
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddRecord}>Save Result</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
