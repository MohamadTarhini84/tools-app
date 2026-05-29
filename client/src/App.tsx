import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import GradientBackground from "./components/layout/GradientBackground";
import ScrollToTop from "./components/layout/ScrollToTop";
import ProtectedRoute from "./routes/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ImageTool from "./pages/tools/ImageTool";
import DevTool from "./pages/tools/DevTool";
import PdfTool from "./pages/tools/PdfTool";
import ToolsCategory from "./pages/tools/ToolsCategory";
import Tools from "./pages/Tools";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <GradientBackground />
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <About />
              </Layout>
            }
          />
          <Route
            path="/pricing"
            element={
              <Layout>
                <Pricing />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* All tools listing */}
          <Route
            path="/tools"
            element={
              <Layout>
                <Tools />
              </Layout>
            }
          />

          {/* Tool category listing routes */}
          <Route
            path="/tools/:category"
            element={
              <Layout>
                <ToolsCategory />
              </Layout>
            }
          />

          {/* Individual tool routes */}
          <Route
            path="/tools/images/:tool"
            element={
              <Layout>
                <ImageTool />
              </Layout>
            }
          />
          <Route
            path="/tools/devtools/:tool"
            element={
              <Layout>
                <DevTool />
              </Layout>
            }
          />
          <Route
            path="/tools/pdf/:tool"
            element={
              <Layout>
                <PdfTool />
              </Layout>
            }
          />

          {/* Example protected route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <main className="flex-1 flex items-center justify-center pt-28 pb-20">
                    <h1 className="text-white text-3xl font-bold">Dashboard</h1>
                  </main>
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <Layout>
                <main className="flex-1 flex flex-col items-center justify-center gap-4 pt-28 pb-20">
                  <h1 className="text-white text-6xl font-bold">404</h1>
                  <p className="text-slate-400">Page not found.</p>
                  <a href="/" className="text-blue-400 hover:text-blue-300 text-sm">
                    Back to home
                  </a>
                </main>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
