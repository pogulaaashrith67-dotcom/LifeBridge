import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';

// Public pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { Resources } from './pages/Resources';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';

// Student Support
import { StudentHome } from './pages/student/StudentHome';
import { InternshipFinder } from './pages/student/InternshipFinder';
import { ResumeBuilder } from './pages/student/ResumeBuilder';
import { StudyPlanner } from './pages/student/StudyPlanner';
import { CareerGuidance } from './pages/student/CareerGuidance';
import { AcademicProblemSolver } from './pages/student/AcademicProblemSolver';
import { ProjectDevelopment } from './pages/student/ProjectDevelopment';

// Legal Help
import { LegalHome } from './pages/legal/LegalHome';
import { LetterGenerator } from './pages/legal/LetterGenerator';

// Public Problems
import { PublicProblemsHome } from './pages/public/PublicProblemsHome';
import { NewReport } from './pages/public/NewReport';
import { MyReports } from './pages/public/MyReports';
import { ReportDetail } from './pages/public/ReportDetail';

// Authenticated User Pages
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { MyActivity } from './pages/MyActivity';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />

              {/* Student Support Routes */}
              <Route path="/student-support" element={<StudentHome />} />
              <Route path="/student-support/opportunities" element={<InternshipFinder />} />
              <Route path="/student-support/academic-solver" element={<AcademicProblemSolver />} />
              <Route path="/student-support/projects" element={<ProjectDevelopment />} />
              <Route
                path="/student-support/resume-builder"
                element={
                  <ProtectedRoute>
                    <ResumeBuilder />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-support/study-planner"
                element={
                  <ProtectedRoute>
                    <StudyPlanner />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student-support/career-guidance"
                element={<CareerGuidance />}
              />

              {/* Legal Help Routes */}
              <Route path="/legal-help" element={<LegalHome />} />
              <Route
                path="/legal-help/letter-generator"
                element={
                  <ProtectedRoute>
                    <LetterGenerator />
                  </ProtectedRoute>
                }
              />

              {/* Public Problem Routes */}
              <Route path="/public-problems" element={<PublicProblemsHome />} />
              <Route path="/public-problems/new" element={<NewReport />} />
              <Route
                path="/public-problems/my-reports"
                element={
                  <ProtectedRoute>
                    <MyReports />
                  </ProtectedRoute>
                }
              />
              <Route path="/public-problems/:id" element={<ReportDetail />} />

              {/* User Private Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/my-activity"
                element={
                  <ProtectedRoute>
                    <MyActivity />
                  </ProtectedRoute>
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
