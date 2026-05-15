type Props = {
  documentId?: string;
};

function Sidebar({
  documentId,
}: Props) {

  return (
    <div className="
      w-64
      border-r
      border-zinc-800
      p-4
      flex
      flex-col
    ">

      <h1 className="
        text-2xl
        font-bold
        mb-6
      ">
        Collab Editor
      </h1>

      <button
        onClick={() => {
          window.location.href = "/";
        }}
        className="
          bg-zinc-800
          hover:bg-zinc-700
          transition
          rounded-lg
          py-2
          px-4
          mb-6
        "
      >
        ← Dashboard
      </button>

      <div className="space-y-3">

        <div className="
          text-zinc-400
          text-sm
        ">
          Current Document
        </div>

        <div className="
          bg-zinc-900
          rounded-lg
          p-3
          break-all
          text-sm
        ">
          {documentId}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;