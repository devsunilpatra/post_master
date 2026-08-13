import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Accounts = lazy(() => import("./pages/Accounts"));
const Scheduler = lazy(() => import("./pages/Scheduler"));
const AIComposer = lazy(() => import("./pages/AIComposer"));
import { Toaster } from "react-hot-toast";
import PageLoader from "./components/Fallback/PageLoader";

export default function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/schedule" element={<Scheduler />} />
            <Route path="/ai-composer" element={<AIComposer />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
