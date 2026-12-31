import {
  LayoutDashboard,
  CalendarClock,
  BookOpen,
  PieChart,
  Compass,
  ListChecks,
  NotebookPen,
  Code2,
  CalendarDays,
  Award,
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    key: 1,
    path: "/dashboard",
    icon: <LayoutDashboard size={18} strokeWidth={1.85} />,
  },
  {
    name: "Timetable",
    key: 2,
    path: "/timetable",
    icon: <CalendarClock size={18} strokeWidth={1.85} />,
  },
  {
    name: "Courses",
    key: 3,
    path: "/courses",
    icon: <BookOpen size={18} strokeWidth={1.85} />,
  },
  {
    name: "Analytics",
    key: 4,
    path: "/analytics",
    icon: <PieChart size={18} strokeWidth={1.85} />,
  },
  {
    name: "Planner",
    key: 5,
    path: "/planner",
    icon: <Compass size={18} strokeWidth={1.85} />,
  },
  {
    name: "Curriculum",
    key: 6,
    path: "/curriculum",
    icon: <ListChecks size={18} strokeWidth={1.85} />,
  },
  {
    name: "Details",
    key: 7,
    path: "/details",
    icon: <NotebookPen size={18} strokeWidth={1.85} />,
  },
  {
    name: "Calender",
    key: 9,
    path: "/calender",
    icon: <CalendarDays size={18} strokeWidth={1.85} />,
  },
  {
    name: "Minors",
    key: 10,
    path: "/minors",
    icon: <Award size={18} strokeWidth={1.85} />,
  },
];

export { links };
