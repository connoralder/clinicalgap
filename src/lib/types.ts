export type ProblemStatus = "pending" | "approved" | "rejected";

export type ProblemRow = {
  id: string;
  title: string;
  specialty: string;
  impact: string[] | null;
  description: string;
  context: string | null;
  current_gap: string | null;
  solution_type: string[] | null;
  skills_needed: string[] | null;
  champion_name: string | null;
  champion_role: string | null;
  champion_institution: string | null;
  champion_email: string | null;
  validated_by: number;
  collaborators: number;
  impact_score: number;
  status: ProblemStatus;
  created_at: string;
  created_by: string | null;
};

export type InterestRequestRow = {
  id: string;
  problem_id: string;
  name: string;
  email: string;
  message: string | null;
  created_at: string;
};

