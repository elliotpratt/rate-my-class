import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, LogOut, BookOpen } from 'lucide-react';
import AddClassDialog from '../components/AddClassDialogue';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
// import ClassCard from './ClassCard';
import { ClassItem } from '../types';
import { useUser } from '../components/UserContext';
import './MainDashboard.css';

interface MainDashboardProps {
  onSelectClass?: (classItem: ClassItem) => void;
  onLogout?: () => void;
}

export function MainDashboard({ onSelectClass, onLogout }: MainDashboardProps) {
  const navigate = useNavigate();
  const { logout } = useUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [departments, setDepartments] = useState<string[]>(['all']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch classes from backend API and map them into the ClassItem shape used by the UI.
    // Backend endpoint (server) should be running on port 4000 (see backend/server.js change).
    const fetchClasses = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('http://localhost:4000/api/main');
        if (!res.ok) throw new Error(`Failed to fetch classes: ${res.status}`);
        const data = await res.json();

        // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
        const mapped: ClassItem[] = (data || []).map((row: any, idx: number) => ({
          id: row.id ?? idx,
          code: row.subject_course ?? row.subject_course2 ?? 'UNKNOWN',
          name: row.course_title ?? row.subject_course ?? 'No title',
          department: JSON.parse(row.fcc_requirement_groups) ?? JSON.parse(row.fcc_requirements) ?? [],
          professors: row.professors ?? [],
          // backend sometimes returns avg_rating / num_reviews (see ReviewPage mapping)
          overallRating: Number(row.avg_rating ?? 0),
          totalReviews: Number(row.num_reviews ?? 0),
          reviews: [],
        }));

        setClasses(mapped);

        // derive departments
        const depts = Array.from(new Set(mapped.map((c) => c.department).flat())).filter(Boolean);
        setDepartments(['all', ...depts]);
      } catch (err: any) {
        console.error(err);
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const formatProfs = (profs: string[]) => {
    const profList = profs.map((v) => {
      const arr = v.split(", ");
      if (arr.length == 2) {
        return `${arr[1]} ${arr[0]}`;
      }
      return arr[0];
    });
    const formattedProfs = profList.length > 3 
      ? profList.slice(0, 3).join(", ") + ", ..." 
      : profList.join(", ");
    return formattedProfs;
  };

  const filteredClasses = classes.filter((classItem) => {
    const matchesSearch =
      classItem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      classItem.professors.some(str => str.toLowerCase().includes(searchQuery.toLowerCase())) ||
      classItem.code.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment = selectedDepartment === 'all' || classItem.department.includes(selectedDepartment);

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="min-h-screen bg-gray-50 dashboard-root">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="header-top mb-4">
            <h1 className="text-blue-600">Class Database</h1>
            <Button
              variant="outline"
              onClick={() => {
                if (onLogout) onLogout();
                else {
                  logout();
                  navigate('/');
                }
              }}
              className="whitespace-nowrap control-pill"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          {/* Search and Add */}
          <div className="flex">
            <div className="flex-1 relative ">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for a class..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full control-pill"
              />
            </div>
            {/* <Button onClick={() => setShowAddDialog(true)} className="control-pill flex-shrink-0">
              <Plus className="w-4 h-4 mr-2" />
              Add Class
            </Button> */}
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Department Filters */}
        <div className="mb-6">
          <h3 className="text-sm font-bold mb-3 text-black">Departments</h3>
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`dept-pill px-3 py-1.5 text-sm rounded transition-colors ${selectedDepartment === dept
                  ? 'bg-black text-white'
                  : 'bg-white text-black border border-gray-300 hover:bg-gray-50'
                  }`}
              >
                {dept === 'all' ? 'All Departments' : dept}
              </button>
            ))}
          </div>
        </div>

        {/* Class List */}
        <div className="space-y-4">
          {loading && (
            <div className="text-center py-12 text-gray-500">Loading classes...</div>
          )}

          {error && (
            <div className="text-center py-12 text-red-500">Error: {error}</div>
          )}

          {!loading && !error && filteredClasses.map((classItem) => (
            <div
              key={classItem.id}
              className="card-style bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md cursor-pointer transition-shadow p-6"
              onClick={() => {
                if (onSelectClass) onSelectClass(classItem);
                else navigate(`/reviews/${classItem.code}`);
              }}
            >
              <div className="card-row">
                <div className="icon-pill">
                  <BookOpen />
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-semibold text-blue-600 hover:underline mb-1">
                    {classItem.code} - {classItem.name}
                  </h2>
                  <p className="text-sm text-gray-700 mb-2">{formatProfs(classItem.professors)}
                  </p>
                  <span className="inline-block px-2 py-0.5 text-xs bg-gray-200 text-gray-800 rounded">
                    {classItem.department.join(", ")}
                  </span>
                </div>

                <div className="rating-block flex-shrink-0">
                  {((classItem.totalReviews && classItem.totalReviews > 0) || (Number(classItem.overallRating ?? 0) > 0)) ? (
                    <>
                      <div className="rating-number">{Number(classItem.overallRating ?? 0).toFixed(1)}</div>
                      <div className="rating-sub">{classItem.totalReviews ? `${classItem.totalReviews} review${classItem.totalReviews !== 1 ? 's' : ''}` : 'Estimated'}</div>
                    </>
                  ) : (
                    <>
                      <div className="rating-number muted">—</div>
                      <div className="rating-sub">No reviews</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && !loading && (
          <div className="text-center py-12 text-gray-500">
            No classes found. Try adjusting your search or filters.
          </div>
        )}
      </div>

      {/* <AddClassDialog
        open={showAddDialog}
        onClose={() => setShowAddDialog(false)}
      /> */}
    </div>
  );
}

export default MainDashboard;