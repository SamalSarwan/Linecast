import type { ProjectFormat } from "@/lib/formats";

export type Project = {
  id: string;
  user_id: string;
  title: string;
  brief: string;
  format: ProjectFormat;
  target_seconds: number;
  // 1, or 2 for a Host and Guest dialogue
  speakers: 1 | 2;
  status: "DRAFT" | "APPROVED";
  script: string;
  // Dialogue only: the script split into Host and Guest turns
  turns: { speaker: "Host" | "Guest"; text: string }[] | null;
  word_count: number;
  revision: number;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
};

export type NewProject = Pick<
  Project,
  "title" | "brief" | "format" | "target_seconds"
> &
  Partial<Pick<Project, "speakers">>;
