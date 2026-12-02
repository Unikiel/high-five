import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { COURSES } from "@/lib/courseData";
import { byStudent, courseCodeOf } from "@/lib/legacyFields";
import { Target, Zap, BookOpen, Brain, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { loadQuestionBank, loadCurriculum } from '@/lib/cedRepository';
import { CED_VERSION } from '@/content/curriculum';
import { selectExamQuestions } from '@/lib/cedExam';
import BackLink from "@/components/BackLink";
import { REAL_EXAM_CONFIG, DEFAULT_FULL_EXAM } from "@/lib/examConfig";

// "written" is how many free-response questions the optional written section adds.
const EXAM_TYPES = [
  { id: "quick", label: "Quick Quiz", description: "10 questions, 15 min", questions: 10, minutes: 15, written: 1, icon: Zap },
  { id: "unit", label: "Unit Test", description: "20 questions, 30 min", questions: 20, minutes: 30, written: 2, icon: BookOpen },
  { id: "full", label: "Full-length mock exam", description: "Real exam length & timing", questions: 45, minutes: 90, written: 4, icon: Target },
  { id: "adaptive", label: "Adaptive", description: "AI-adjusted difficulty", questions: 20, minutes: 30, written: 2, icon: Brain },
];
const WRITTEN_MINUTES = 10;

export default function Practice() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultCourse = searchParams.get("course") || "";

  const [selectedCourse, setSelectedCourse] = useState(defaultCourse);
  const [selectedType, setSelectedType] = useState("quick");
  const [selectedUnit, setSelectedUnit] = useState("all");
  const [enrollments, setEnrollments] = useState([]);
  const [recentExams, setRecentExams] = useState([]);
  const [starting, setStarting] = useState(false);
  const [includeWritten, setIncludeWritten] = useState(true);
  const fullConfig = selectedType === 'full' && REAL_EXAM_CONFIG[selectedCourse];
  const writtenCount = fullConfig?.written || EXAM_TYPES.find(t=>t.id===selectedType).written;
  const writtenMinutes = fullConfig?.writtenMinutes || writtenCount*WRITTEN_MINUTES;
  const [error,setError]=useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [enr, exams] = await Promise.all([
        base44.entities.Enrollment.filter(byStudent(user)),
        base44.entities.Exam.filter(byStudent(user), "-created_date", 10)
      ]);
      setEnrollments(enr);
      setRecentExams(exams);
    } catch (e) {}
  };

  const enrolledCourses = COURSES.filter(c => enrollments.some(e => courseCodeOf(e) === c.code));
  const course = COURSES.find(c => c.code === selectedCourse);

  const startExam = async () => {
    if (!selectedCourse) return;
    setStarting(true);
    setError('');
    try {
      const examType = EXAM_TYPES.find(t => t.id === selectedType);
      const realExam = REAL_EXAM_CONFIG[selectedCourse] || DEFAULT_FULL_EXAM;
      const totalQuestions = selectedType === "full" ? realExam.questions : examType?.questions;
      const timeLimit = selectedType === "full" ? realExam.minutes : examType?.minutes;
      let unitId;
      if (selectedUnit !== "all" && selectedType !== "full") {
        const {units}=await loadCurriculum(selectedCourse);
        unitId=units.find(u=>u.unit_number===Number(selectedUnit))?.id;
        if (!unitId) throw new Error('This unit could not be loaded.');
      }
      const settings = {
        student_id: user?.id || user?.email,
        student_email: user?.email,
        course_id: selectedCourse,
        course_code: selectedCourse,
        unit_id: unitId,
        title: `${course?.name} - ${examType?.label}`,
        type: selectedType === "full" ? "full" : selectedType === "unit" ? "unit" : "practice",
        status: "in_progress",
        total_questions: totalQuestions,
        time_limit_minutes: timeLimit + (includeWritten ? writtenMinutes : 0),
        free_response_count: includeWritten ? writtenCount : 0,
        adaptive_difficulty: selectedType === "adaptive" ? "adaptive" : "medium",
        started_at: new Date().toISOString(),
        ced_revision:CED_VERSION,
        answers: {}
      };
      const assigned=selectExamQuestions(settings, await loadQuestionBank(selectedCourse));
      const exam=await base44.entities.Exam.create({...settings,questions:assigned.map(q=>q.id)});
      navigate(`/practice/exam/${exam.id}`);
    } catch (e) {
      setError(e.message || 'The exam could not be started.');
    }
    setStarting(false);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <BackLink to="/dashboard" label="Back to Dashboard" />
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Practice Exams</h1>
        <p className="text-muted-foreground mt-1">Adaptive practice aligned with College Board standards</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Config panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Select */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Select Course</CardTitle>
            </CardHeader>
            <CardContent>
              {enrolledCourses.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-sm text-muted-foreground mb-3">Enroll in courses first to practice</p>
                  <Button variant="outline" onClick={() => navigate("/courses")}>Browse Courses</Button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {enrolledCourses.map(c => (
                    <button
                      key={c.code}
                      onClick={() => {setSelectedCourse(c.code);setSelectedUnit("all");}}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                        selectedCourse === c.code ? "border-primary bg-primary/5" : "border-border hover:border-border/80 hover:bg-muted/30"
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-lg flex-shrink-0"
                        style={{ backgroundColor: c.color }}>{c.icon}</div>
                      <span className="text-sm font-medium text-foreground leading-tight">{c.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Unit Select */}
          {course && selectedType !== "full" && (
            <Card className="border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Focus Area</CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select unit..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Units (Full Course)</SelectItem>
                    {course.units.map(u => (
                      <SelectItem key={u.number} value={String(u.number)}>
                        Unit {u.number}: {u.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {/* Exam Type */}
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Exam Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {EXAM_TYPES.map(({ id, label, description, icon: Icon }) => {
                  const cfg = REAL_EXAM_CONFIG[selectedCourse];
                  const desc = id === "full" && cfg ? `${cfg.questions} questions, ${cfg.minutes} min` : description;
                  return (
                  <button
                    key={id}
                    onClick={() => setSelectedType(id)}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
                      selectedType === id ? "border-primary bg-primary/5" : "border-border hover:border-border/80 hover:bg-muted/30"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      selectedType === id ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                    </div>
                  </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Written section</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Adds {writtenCount} free-response question{writtenCount === 1 ? "" : "s"}, graded by AI when you submit (+{writtenMinutes} min)
                </p>
              </div>
              <Switch checked={includeWritten} onCheckedChange={setIncludeWritten} />
            </CardContent>
          </Card>

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button
            size="lg"
            className="w-full gap-2 text-base"
            disabled={!selectedCourse || starting}
            onClick={startExam}
          >
            <Play className="w-5 h-5" />
            {starting ? "Starting..." : "Start Exam"}
          </Button>
        </div>

        {/* Recent Exams */}
        <div>
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentExams.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No exams yet</p>
              ) : (
                recentExams.map(exam => (
                  <div key={exam.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{exam.title}</p>
                      <p className="text-xs text-muted-foreground">{new Date(exam.created_date).toLocaleDateString()}</p>
                    </div>
                    {exam.score != null ? (
                      <Badge className={exam.score >= 70 ? "bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-400 border-0" : "bg-red-100 text-red-700 border-0"}>
                        {exam.score}%
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-xs">In Progress</Badge>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}