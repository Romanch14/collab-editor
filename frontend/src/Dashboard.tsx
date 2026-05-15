import {
  useNavigate,
} from "react-router-dom";

import DocumentCard
from "./components/DocumentCard";

import {
  useDocuments,
} from "./hooks/useDocuments";

function Dashboard() {

  const navigate =
    useNavigate();

  const {
    documents,
    createDocument,
    deleteDocument,
  } = useDocuments();

  return (
    <div className="
      min-h-screen
      bg-zinc-950
      text-white
      p-10
    ">

      <div className="
        max-w-6xl
        mx-auto
      ">

        {/* HEADER */}
        <div className="
          flex
          items-center
          justify-between
          mb-10
        ">

          <div>

            <h1 className="
              text-5xl
              font-bold
              mb-3
            ">
              Collab Editor
            </h1>

            <p className="
              text-zinc-400
              text-lg
            ">
              Realtime collaborative
              workspace
            </p>

          </div>

          <button
            onClick={() =>
              createDocument(
                navigate
              )
            }
            className="
              bg-blue-600
              hover:bg-blue-700
              px-6
              py-3
              rounded-xl
              text-lg
              transition
            "
          >
            + New Document
          </button>
        </div>

        {/* DOCUMENTS */}
        {documents.length === 0 ? (

          <div className="
            text-zinc-400
            text-lg
            mt-20
          ">
            No documents yet.
          </div>

        ) : (

          <div className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
          ">

            {documents.map(
              (doc) => (

                <DocumentCard
                  key={doc.id}
                  document={doc}
                  onDelete={
                    deleteDocument
                  }
                />
              )
            )}

          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;