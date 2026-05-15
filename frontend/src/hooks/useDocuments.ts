import {
  useEffect,
  useState,
} from "react";

import {
  supabase,
} from "../supabase";

import type {
  DocumentItem,
} from "../types/document";

export function useDocuments() {

  const [
    documents,
    setDocuments,
  ] = useState<
    DocumentItem[]
  >([]);

  // FETCH
  const fetchDocuments =
    async () => {

      const { data } =
        await supabase
          .from("documents")
          .select("id, title")
          .order(
            "created_at",
            {
              ascending: false,
            }
          );

      if (data) {
        setDocuments(data);
      }
    };

  // CREATE
  const createDocument =
        async (
            navigate: any
        ) => {

            const title =
            prompt(
                "Enter document name"
            );

            const cleanTitle =
            title
                ?.trim()
                .slice(0, 50);

            if (!cleanTitle)
            return;

            const id =
            crypto.randomUUID();

            const { error } =
            await supabase
                .from("documents")
                .insert({
                id,
                title: cleanTitle,
                content: "",
                });

            if (error) {

            console.log(error);
            return;
            }

            navigate(
            `/document/${id}`
            );
        };

  // DELETE
  const deleteDocument =
    async (
      id: string
    ) => {

      const confirmDelete =
        confirm(
          "Delete this document?"
        );

      if (!confirmDelete)
        return;

      await supabase
        .from("documents")
        .delete()
        .eq("id", id);

      fetchDocuments();
    };

  useEffect(() => {

    fetchDocuments();

  }, []);

  return {
    documents,
    createDocument,
    deleteDocument,
  };
}