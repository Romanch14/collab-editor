import {
  supabase,
} from "../supabase";

export async function getDocument(
  documentId: string
) {

  const { data } =
    await supabase
      .from("documents")
      .select("*")
      .eq("id", documentId)
      .single();

  return data;
}

export async function createDocument(
  documentId: string
) {

  await supabase
    .from("documents")
    .insert({
      id: documentId,
      content: "",
    });
}

export async function saveDocument(
  documentId: string,
  content: string
) {

  await supabase
    .from("documents")
    .update({
      content,
    })
    .eq("id", documentId);
}