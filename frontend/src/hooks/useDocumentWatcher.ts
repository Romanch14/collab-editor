import {
  useEffect,
} from "react";

import {
  supabase,
} from "../supabase";

export function useDocumentWatcher({
  documentId,
  navigate,
}: any) {

  useEffect(() => {

    if (!documentId)
      return;

    const interval =
      setInterval(async () => {

        const { data } =
          await supabase
            .from("documents")
            .select("id")
            .eq(
              "id",
              documentId
            )
            .single();

        if (!data) {

          alert(
            "This document was deleted."
          );

          navigate("/");
        }

      }, 2000);

    return () =>
      clearInterval(interval);

  }, [
    documentId,
    navigate,
  ]);
}