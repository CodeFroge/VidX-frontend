import React, { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import FullScreenLoader from "../components/ui/FullScreenLoader";
import Spinner from "../components/ui/Spinner";
import Layout from "../components/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";

// Lazy pages
const Home = lazy(() => import("../pages/Home"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const VerifyEmail = lazy(() => import("../pages/VerifyEmail"));
const Watch = lazy(() => import("../pages/Watch"));
const Upload = lazy(() => import("../pages/Upload"));
const Channel = lazy(() => import("../pages/Channel"));
const NotFound = lazy(() => import("../pages/NotFound"));
const StoryWatch = lazy(() => import("../pages/StoryWatch"));
const Subscriptions = lazy(() => import("../pages/Subscriptions"));
const LikedVideos = lazy(() => import("../pages/LikedVideos"));
const History = lazy(() => import("../pages/History"));
const Trending = lazy(() => import("../pages/Trending"));
const Category = lazy(() => import("../pages/Category"));
const Profile = lazy(() => import("../pages/Profile"));
const SearchResults = lazy(() => import("../pages/SearchResults"));
// New sidebar pages
const Library = lazy(() => import("../pages/Library"));
const WatchLater = lazy(() => import("../pages/WatchLater"));
const Studio = lazy(() => import("../pages/StudioPage"));
const ChannelStudio = lazy(() => import("../pages/ChannelStudio"));
const PremiumContent = lazy(() => import("../pages/PremiumContent"));
// const Analytics = lazy(() => import("../pages/Analytics"));
const AdminDashboard = lazy(() => import("../pages/admin/Dashboard"));
const ManageUsers = lazy(() => import("../pages/admin/ManageUsers"));
const Reports = lazy(() => import("../pages/admin/Reports"));

const AppRoutes = () => {
  const { token, user } = useSelector((state) => state.auth);
  const isAuthenticated = !!token && !!user;

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          !isAuthenticated ? (
            <Suspense
              fallback={<FullScreenLoader message="Preparing login..." />}
            >
              <Login />
            </Suspense>
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route
        path="/register"
        element={
          !isAuthenticated ? (
            <Suspense
              fallback={<FullScreenLoader message="Loading registration..." />}
            >
              <Register />
            </Suspense>
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route
        path="/verify-email"
        element={
          <Suspense
            fallback={<FullScreenLoader message="Loading verification..." />}
          >
            <VerifyEmail />
          </Suspense>
        }
      />

      {/* Layout Routes */}
      <Route element={<Layout />}>
        <Route
          path="/profile"
          element={
            <Suspense fallback={<Spinner message="Loading profile..." />}>
              <Profile />
            </Suspense>
          }
        />

        <Route
          path="/"
          element={
            <Suspense
              fallback={<FullScreenLoader message="Loading homepage..." />}
            >
              <Home />
            </Suspense>
          }
        />
        <Route
          path="/watch/:videoId"
          element={
            <Suspense fallback={<Spinner message="Loading video..." />}>
              <Watch />
            </Suspense>
          }
        />
        <Route
          path="/channel/:channelId/*"
          element={
            <Suspense fallback={<Spinner message="Loading channel..." />}>
              <Channel />
            </Suspense>
          }
        />
        <Route
          path="/storyWatch/:storyId"
          element={
            <Suspense fallback={<Spinner message="Loading story..." />}>
              <StoryWatch />
            </Suspense>
          }
        />
        <Route
          path="/search"
          element={
            <Suspense fallback={<Spinner message="Searching..." />}>
              <SearchResults />
            </Suspense>
          }
        />
        <Route
          path="/upload"
          element={
            <ProtectedRoute allowedRoles={["creator", "admin"]}>
              <Suspense
                fallback={<FullScreenLoader message="Opening uploader..." />}
              >
                <Upload />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/studio"
          element={
            <ProtectedRoute allowedRoles={["creator", "admin"]}>
              <Suspense fallback={<Spinner message="Opening studio..." />}>
                <Studio />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/channel-studio"
          element={
            <ProtectedRoute allowedRoles={["creator", "admin"]}>
              <Suspense fallback={<Spinner message="Opening channel studio..." />}>
                <ChannelStudio />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/subscriptions"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense
                fallback={<Spinner message="Loading subscriptions..." />}
              >
                <Subscriptions />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/liked"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense
                fallback={<Spinner message="Loading liked videos..." />}
              >
                <LikedVideos />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense fallback={<Spinner message="Loading history..." />}>
                <History />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/library"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense fallback={<Spinner message="Loading library..." />}>
                <Library />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/watch-later"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense fallback={<Spinner message="Loading watch later..." />}>
                <WatchLater />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/premium"
          element={
            <ProtectedRoute allowedRoles={["user", "creator", "admin"]}>
              <Suspense fallback={<Spinner message="Loading premium content..." />}>
                <PremiumContent />
              </Suspense>
            </ProtectedRoute>
          }
        />

        {/* <Route
          path="/analytics"
          element={
            <ProtectedRoute allowedRoles={["creator", "admin"]}>
              <Suspense fallback={<Spinner message="Loading analytics..." />}>
                <Analytics />
              </Suspense>
            </ProtectedRoute>
          }
        /> */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Suspense fallback={<Spinner message="Opening dashboard..." />}>
                <AdminDashboard />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Suspense fallback={<Spinner message="Loading users..." />}>
                <ManageUsers />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Suspense fallback={<Spinner message="Loading reports..." />}>
                <Reports />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route
          path="/trending"
          element={
            <Suspense fallback={<Spinner message="Loading trending..." />}>
              <Trending />
            </Suspense>
          }
        />
        <Route
          path="/category/:categoryId"
          element={
            <Suspense fallback={<Spinner message="Loading category..." />}>
              <Category />
            </Suspense>
          }
        />

        {/* Catch-all */}
        <Route
          path="*"
          element={
            <Suspense fallback={<FullScreenLoader message="Searching..." />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
