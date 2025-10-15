// Main App components
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import Footer from './components/footer';
import HomePage from './pages/home';

// Degree routes
import DegreesPage from './pages/Degree/allDegrees';
import SingleDegreePage from './pages/Degree/singleDegree';
import CreateDegreePage from './pages/Degree/createDegree';

// Cohort routes
import CohortsPage from './pages/Cohort/allCohorts';
import SingleCohortPage from './pages/Cohort/singleCohort';
import ModulesInCohortPage from './pages/Cohort/modulesInCohort';
import CreateCohortPage from './pages/Cohort/createCohort';

//Module routes
import ModulesPage from './pages/Module/allModules';
import SingleModulePage from './pages/Module/singleModule';
import CreateModulePage from './pages/Module/createModule';
import ModuleStudentsPage from './pages/Student/studentInModule';

// Student routes
import StudentsPage from './pages/Student/singleStudents';
import CreateStudentPage from './pages/Student/createStudent';
import SetStudentGrade from './pages/Student/setStudentGrade';

function App() {
  return (
    <Router>
        <Navbar />
        
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Degree Routes */}
            <Route path="/degrees" element={<DegreesPage />} />
            <Route path="/degrees/:code" element={<SingleDegreePage />} />
            <Route path="/degrees/create" element={<CreateDegreePage />} />

            {/* Cohort Routes */}
            <Route path="/cohorts" element={<CohortsPage />} />
            <Route path="/cohorts/:id" element={<SingleCohortPage />} />
            <Route path="/cohorts/create" element={<CreateCohortPage />} />
            <Route path="/modules/delivered_to/:id" element={<ModulesInCohortPage />} />

            {/* Module Routes */}
            <Route path="/modules" element={<ModulesPage />} />
            <Route path="/modules/:code" element={<SingleModulePage />} />
            <Route path="/modules/create" element={<CreateModulePage />} />
            <Route path="/modules/:code/students" element={<ModuleStudentsPage />} />

            {/* Student Routes */}
            <Route path="/students/:student_id" element={<StudentsPage />} />
            <Route path="/students/create" element={<CreateStudentPage />} />
            <Route path="/setgrade/:student_id" element={<SetStudentGrade />} />
          </Routes>

        <Footer />
    </Router>
  );
}

export default App;