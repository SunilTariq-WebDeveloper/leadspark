import React from "react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "../common/ToastContainer";
import { PublicNavbar } from "./PublicNavbar";

export const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ToastContainer />
    </div>
  );
};
