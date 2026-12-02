"use client";

import { useTitle } from "../hooks/useTitle";
import CreditBreakdownChart from "../components/details/CreditBreakdown";
import SemesterTrendChart from "../components/details/Semester";
import Mandatory from "../components/details/Mandatory";
import CurriculumTable from "../components/planner/CurriculumTable";
import { curriculumPathway1 } from "../../constants/semesterplan";
import AdditionalDetails from "../components/details/AdditionalDetails";

const Details = () => {
  useTitle("Details");
  return (
    <div className="w-full min-h-[calc(100dvh-4rem)] bg-[var(--bg-canvas)] p-4 sm:p-6">
      <div className="mx-auto max-w-8xl space-y-6">
        <div className="surface-card p-6 text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            IIT Gandhinagar Academic Details &amp; Degree Requirements
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
            Credit distribution, semester-wise progress, honours &amp; minor
            norms, and mandatory institute baskets.
          </p>
        </div>

        <CreditBreakdownChart />
        <SemesterTrendChart />
        <AdditionalDetails />
        <Mandatory />

        <div className="space-y-3">
          <div className="surface-card px-5 py-3 text-center">
            <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
              Academic Plan · UG Curriculum (Institute Level Plan)
            </h2>
          </div>
          <CurriculumTable curriculum={curriculumPathway1} />
        </div>
      </div>
    </div>
  );
};

export default Details;
