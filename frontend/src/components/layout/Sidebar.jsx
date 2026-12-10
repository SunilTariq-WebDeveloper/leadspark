// // import React from 'react';
// // import { NavLink, useNavigate } from 'react-router-dom';
// // import { useAuthStore } from '../../store/authStore';
// // import { useUIStore } from '../../store/uiStore';
// // import {
// //   LayoutDashboard,
// //   Search,
// //   BookmarkCheck,
// //   History,
// //   Bot,
// //   BarChart3,
// //   Settings,
// //   HelpCircle,
// //   LogOut,
// //   ShieldCheck,
// //   Globe2,
// //   Zap
// // } from 'lucide-react';

// // export const Sidebar = () => {
// //   const navigate = useNavigate();
// //   const { user, logout } = useAuthStore();
// //   const { isSidebarCollapsed, addToast } = useUIStore();

// //   const navItems = [
// //     { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
// //     { name: 'Find Leads', path: '/dashboard/find-leads', icon: Search },
// //     { name: 'My Leads', path: '/dashboard/my-leads', icon: BookmarkCheck },
// //     { name: 'Search History', path: '/dashboard/history', icon: History },
// //     { name: 'Lead Assistant', path: '/dashboard/ai-assistant', icon: Bot },
// //     { name: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
// //     { name: 'Account Settings', path: '/dashboard/settings', icon: Settings },
// //     { name: 'Help & Support', path: '/dashboard/support', icon: HelpCircle },
// //   ];

// //   const handleLogout = async () => {
// //     await logout();
// //     addToast('Logged out successfully.', 'info');
// //     navigate('/login');
// //   };

// //   return (
// //     <aside
// //       className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-white transition-all duration-300 md:static ${
// //         isSidebarCollapsed ? 'w-20' : 'w-64'
// //       }`}
// //     >
// //       {/* Brand Logo Header */}
// //       <div className="flex h-16 items-center px-5 border-b border-border">
// //         <NavLink to="/dashboard" className="flex items-center gap-3">
// //           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm font-bold text-lg">
// //             <Zap className="w-5 h-5 fill-white text-white" />
// //           </div>
// //           {!isSidebarCollapsed && (
// //             <div className="flex flex-col">
// //               <span className="font-bold text-lg leading-tight tracking-tight text-text-primary">
// //                 LeadSpark
// //               </span>
// //               <span className="text-[11px] font-medium text-text-secondary tracking-wide uppercase">
// //                 Lead Discovery SaaS
// //               </span>
// //             </div>
// //           )}
// //         </NavLink>
// //       </div>

// //       {/* Navigation Links */}
// //       <nav className="flex-1 space-y-1.5 px-3 py-4 overflow-y-auto">
// //         {navItems.map((item) => {
// //           const Icon = item.icon;
// //           return (
// //             <NavLink
// //               key={item.name}
// //               to={item.path}
// //               end={item.path === '/dashboard'}
// //               className={({ isActive }) =>
// //                 `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
// //                   isActive
// //                     ? 'bg-primary text-white shadow-sm font-semibold'
// //                     : 'text-text-secondary hover:bg-primary-pale hover:text-primary'
// //                 } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`
// //               }
// //               title={isSidebarCollapsed ? item.name : undefined}
// //             >
// //               <Icon className="h-5 w-5 shrink-0" />
// //               {!isSidebarCollapsed && (
// //                 <span className="flex-1 truncate">{item.name}</span>
// //               )}
// //             </NavLink>
// //           );
// //         })}

// //         {/* Dedicated Admin Navigation Link if role is admin */}
// //         {user?.role === 'admin' && (
// //           <div className="pt-2 border-t border-border mt-2">
// //             <NavLink
// //               to="/dashboard/admin"
// //               className={({ isActive }) =>
// //                 `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
// //                   isActive
// //                     ? 'bg-primary text-white shadow-sm font-semibold'
// //                     : 'text-text-secondary hover:bg-primary-pale hover:text-primary'
// //                 } ${isSidebarCollapsed ? 'justify-center px-2' : ''}`
// //               }
// //               title={isSidebarCollapsed ? 'Admin Console' : undefined}
// //             >
// //               <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
// //               {!isSidebarCollapsed && (
// //                 <div className="flex items-center justify-between flex-1 truncate">
// //                   <span>Admin Console</span>
// //                   <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
// //                     Admin
// //                   </span>
// //                 </div>
// //               )}
// //             </NavLink>
// //           </div>
// //         )}
// //       </nav>

// //       {/* Bottom Info Banner & Sign Out */}
// //       <div className="p-3 border-t border-border">
// //         {!isSidebarCollapsed && (
// //           <div className="mb-3 rounded-xl bg-primary-pale p-3 text-xs border border-blue-100">
// //             <div className="flex items-center gap-1.5 font-semibold text-primary mb-1">
// //               <Globe2 className="w-4 h-4" />
// //               <span>Target: Missing Website</span>
// //             </div>
// //             <p className="text-text-secondary text-[11px] leading-relaxed">
// //               Discover established local businesses without official websites and propose web solutions.
// //             </p>
// //           </div>
// //         )}

// //         <button
// //           onClick={handleLogout}
// //           className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-text-secondary hover:bg-rose-50 hover:text-[#DC2626] transition-colors ${
// //             isSidebarCollapsed ? 'justify-center px-2' : ''
// //           }`}
// //           title="Sign Out"
// //         >
// //           <LogOut className="h-5 w-5 shrink-0" />
// //           {!isSidebarCollapsed && <span>Log Out</span>}
// //         </button>
// //       </div>
// //     </aside>
// //   );
// // };

// // export default Sidebar;

// import React from "react";
// import { NavLink, useNavigate } from "react-router-dom";
// import { useAuthStore } from "../../store/authStore";
// import { useUIStore } from "../../store/uiStore";
// import {
//   LayoutDashboard,
//   Search,
//   BookmarkCheck,
//   History,
//   Bot,
//   BarChart3,
//   Settings,
//   HelpCircle,
//   LogOut,
//   ShieldCheck,
//   Globe2,
//   Zap,
// } from "lucide-react";

// export const Sidebar = () => {
//   const navigate = useNavigate();
//   const { user, logout } = useAuthStore();
//   const { isSidebarCollapsed, closeSidebar, addToast } = useUIStore();

//   const navItems = [
//     { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
//     { name: "Find Leads", path: "/dashboard/find-leads", icon: Search },
//     { name: "My Leads", path: "/dashboard/my-leads", icon: BookmarkCheck },
//     { name: "Search History", path: "/dashboard/history", icon: History },
//     { name: "Lead Assistant", path: "/dashboard/ai-assistant", icon: Bot },
//     { name: "Analytics", path: "/dashboard/analytics", icon: BarChart3 },
//     { name: "Account Settings", path: "/dashboard/settings", icon: Settings },
//     { name: "Help & Support", path: "/dashboard/support", icon: HelpCircle },
//   ];

//   const handleNavClick = () => {
//     if (window.innerWidth < 768) {
//       closeSidebar();
//     }
//   };

//   const handleLogout = async () => {
//     await logout();
//     addToast("Logged out successfully.", "info");
//     navigate("/login");
//   };

//   return (
//     <>
//       {/* Mobile Backdrop Overlay */}
//       {!isSidebarCollapsed && (
//         <div
//           onClick={closeSidebar}
//           className="fixed inset-0 z-30 bg-black/40 md:hidden"
//         />
//       )}

//       <aside
//         className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-white transition-all duration-300 md:static md:translate-x-0 ${
//           isSidebarCollapsed
//             ? "-translate-x-full w-64 md:w-20"
//             : "translate-x-0 w-64"
//         }`}
//       >
//         {/* Brand Logo Header */}
//         <div className="flex h-16 items-center px-5 border-b border-border">
//           <NavLink
//             to="/dashboard"
//             onClick={handleNavClick}
//             className="flex items-center gap-3"
//           >
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm font-bold text-lg">
//               <Zap className="w-5 h-5 fill-white text-white" />
//             </div>
//             {!isSidebarCollapsed && (
//               <div className="flex flex-col">
//                 <span className="font-bold text-lg leading-tight tracking-tight text-text-primary">
//                   LeadSpark
//                 </span>
//                 <span className="text-[11px] font-medium text-text-secondary tracking-wide uppercase">
//                   Lead Discovery SaaS
//                 </span>
//               </div>
//             )}
//           </NavLink>
//         </div>

//         {/* Navigation Links */}
//         <nav className="flex-1 space-y-1.5 px-3 py-4 overflow-y-auto">
//           {navItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <NavLink
//                 key={item.name}
//                 to={item.path}
//                 end={item.path === "/dashboard"}
//                 onClick={handleNavClick}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
//                     isActive
//                       ? "bg-primary text-white shadow-sm font-semibold"
//                       : "text-text-secondary hover:bg-primary-pale hover:text-primary"
//                   } ${isSidebarCollapsed ? "justify-center px-2" : ""}`
//                 }
//                 title={isSidebarCollapsed ? item.name : undefined}
//               >
//                 <Icon className="h-5 w-5 shrink-0" />
//                 {!isSidebarCollapsed && (
//                   <span className="flex-1 truncate">{item.name}</span>
//                 )}
//               </NavLink>
//             );
//           })}

//           {/* Dedicated Admin Navigation Link if role is admin */}
//           {user?.role === "admin" && (
//             <div className="pt-2 border-t border-border mt-2">
//               <NavLink
//                 to="/dashboard/admin"
//                 onClick={handleNavClick}
//                 className={({ isActive }) =>
//                   `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
//                     isActive
//                       ? "bg-primary text-white shadow-sm font-semibold"
//                       : "text-text-secondary hover:bg-primary-pale hover:text-primary"
//                   } ${isSidebarCollapsed ? "justify-center px-2" : ""}`
//                 }
//                 title={isSidebarCollapsed ? "Admin Console" : undefined}
//               >
//                 <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
//                 {!isSidebarCollapsed && (
//                   <div className="flex items-center justify-between flex-1 truncate">
//                     <span>Admin Console</span>
//                     <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
//                       Admin
//                     </span>
//                   </div>
//                 )}
//               </NavLink>
//             </div>
//           )}
//         </nav>

//         {/* Bottom Info Banner & Sign Out */}
//         <div className="p-3 border-t border-border">
//           {!isSidebarCollapsed && (
//             <div className="mb-3 rounded-xl bg-primary-pale p-3 text-xs border border-blue-100">
//               <div className="flex items-center gap-1.5 font-semibold text-primary mb-1">
//                 <Globe2 className="w-4 h-4" />
//                 <span>Target: Missing Website</span>
//               </div>
//               <p className="text-text-secondary text-[11px] leading-relaxed">
//                 Discover established local businesses without official websites
//                 and propose web solutions.
//               </p>
//             </div>
//           )}

//           <button
//             onClick={handleLogout}
//             className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-text-secondary hover:bg-rose-50 hover:text-[#DC2626] transition-colors ${
//               isSidebarCollapsed ? "justify-center px-2" : ""
//             }`}
//             title="Sign Out"
//           >
//             <LogOut className="h-5 w-5 shrink-0" />
//             {!isSidebarCollapsed && <span>Log Out</span>}
//           </button>
//         </div>
//       </aside>
//     </>
//   );
// };

// export default Sidebar;

import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useUIStore } from "../../store/uiStore";
import {
  LayoutDashboard,
  Search,
  BookmarkCheck,
  History,
  Bot,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ShieldCheck,
  Globe2,
  Zap,
} from "lucide-react";

export const Sidebar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { isSidebarCollapsed, closeSidebar, addToast } = useUIStore();

  const navItems = [
    { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
    { name: "Find Leads", path: "/dashboard/find-leads", icon: Search },
    { name: "My Leads", path: "/dashboard/my-leads", icon: BookmarkCheck },
    { name: "Search History", path: "/dashboard/history", icon: History },
    { name: "Lead Assistant", path: "/dashboard/ai-assistant", icon: Bot },
    { name: "Analytics", path: "/dashboard/analytics", icon: BarChart3 },
    { name: "Account Settings", path: "/dashboard/settings", icon: Settings },
    { name: "Help & Support", path: "/dashboard/support", icon: HelpCircle },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        closeSidebar();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeSidebar]);

  const handleNavClick = () => {
    if (window.innerWidth < 768) {
      closeSidebar();
    }
  };

  const handleLogout = async () => {
    await logout();
    addToast("Logged out successfully.", "info");
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {!isSidebarCollapsed && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-border bg-white transition-all duration-300 md:static md:translate-x-0 ${
          isSidebarCollapsed
            ? "-translate-x-full w-64 md:w-20"
            : "translate-x-0 w-64"
        }`}
      >
        {/* Brand Logo Header */}
        <div className="flex h-16 items-center px-5 border-b border-border">
          <NavLink
            to="/dashboard"
            onClick={handleNavClick}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm font-bold text-lg">
              <Zap className="w-5 h-5 fill-white text-white" />
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight tracking-tight text-text-primary">
                  LeadSpark
                </span>
                <span className="text-[11px] font-medium text-text-secondary tracking-wide uppercase">
                  Lead Discovery SaaS
                </span>
              </div>
            )}
          </NavLink>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-3 py-4 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/dashboard"}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-sm font-semibold"
                      : "text-text-secondary hover:bg-primary-pale hover:text-primary"
                  } ${isSidebarCollapsed ? "justify-center px-2" : ""}`
                }
                title={isSidebarCollapsed ? item.name : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!isSidebarCollapsed && (
                  <span className="flex-1 truncate">{item.name}</span>
                )}
              </NavLink>
            );
          })}

          {/* Dedicated Admin Navigation Link if role is admin */}
          {user?.role === "admin" && (
            <div className="pt-2 border-t border-border mt-2">
              <NavLink
                to="/dashboard/admin"
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-sm font-semibold"
                      : "text-text-secondary hover:bg-primary-pale hover:text-primary"
                  } ${isSidebarCollapsed ? "justify-center px-2" : ""}`
                }
                title={isSidebarCollapsed ? "Admin Console" : undefined}
              >
                <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
                {!isSidebarCollapsed && (
                  <div className="flex items-center justify-between flex-1 truncate">
                    <span>Admin Console</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                      Admin
                    </span>
                  </div>
                )}
              </NavLink>
            </div>
          )}
        </nav>

        {/* Bottom Info Banner & Sign Out */}
        <div className="px-3 py-2.5 border-t border-border">
          {!isSidebarCollapsed && (
            <div className="mb-2 rounded-xl bg-primary-pale p-2.5 text-xs border border-blue-100">
              <div className="flex items-center gap-1.5 font-semibold text-primary mb-0.5">
                <Globe2 className="w-4 h-4" />
                <span>Target: Missing Website</span>
              </div>
              <p className="text-text-secondary text-[11px] leading-snug">
                Discover established local businesses without official websites
                and propose web solutions.
              </p>
            </div>
          )}

          <button
            onClick={handleLogout}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-text-secondary hover:bg-rose-50 hover:text-[#DC2626] transition-colors ${
              isSidebarCollapsed ? "justify-center px-2" : ""
            }`}
            title="Sign Out"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            {!isSidebarCollapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;