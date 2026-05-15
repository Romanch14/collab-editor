import {
  useNavigate,
} from "react-router-dom";

import type {
  DocumentItem,
} from "../types/document";

type Props = {
  document: DocumentItem;

  onDelete: (
    id: string
  ) => void;
};

function DocumentCard({
  document,
  onDelete,
}: Props) {

  const navigate =
    useNavigate();

  return (
    <div className="
      bg-zinc-900
      rounded-2xl
      p-6
      border
      border-zinc-800
    ">

      <div className="
        text-sm
        text-zinc-400
        mb-3
      ">
        Collaborative Document
      </div>

      <h3 className="
        text-lg
        font-semibold
        mb-6
        break-all
      ">
        {document.title}
      </h3>

      <div className="
        flex
        items-center
      ">

        <button
          onClick={() =>
            navigate(
              `/document/${document.id}`
            )
          }
          className="
            bg-zinc-800
            hover:bg-zinc-700
            px-4
            py-2
            rounded-lg
          "
        >
          Open Document
        </button>

        <button
          onClick={() =>
            onDelete(
              document.id
            )
          }
          className="
            bg-red-600
            hover:bg-red-700
            px-4
            py-2
            rounded-lg
            ml-3
          "
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default DocumentCard;