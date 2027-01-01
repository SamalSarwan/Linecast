import { NewProject, Project } from "@/types/project";
import { TypedSupabaseClient } from "@/utils/supabase";

export async function getProject(
  supabase: TypedSupabaseClient,
  projectId: string,
) {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .single();

  if (error) throw error;
  return data as Project;
}

export async function createProject(
  supabase: TypedSupabaseClient,
  userId: string,
  project: NewProject,
  signal: AbortSignal,
) {
  const { data, error } = await supabase
    .from("projects")
    .insert({ user_id: userId, ...project })
    .select()
    .abortSignal(signal)
    .single();

  if (error) throw error;
  return data as Project;
}
