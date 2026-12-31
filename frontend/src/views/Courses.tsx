"use client";

import { useTitle } from "../hooks/useTitle";
import BranchWise from "../components/courses/BranchWise";

const Courses = () => {
  useTitle("Courses");
  return <BranchWise />;
};

export default Courses;
