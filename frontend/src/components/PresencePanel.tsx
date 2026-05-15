import type {
  CursorMap,
} from "../types/socket";

type Props = {
  users: string[];
  cursors: CursorMap;
};

function PresencePanel({
  users,
  cursors,
}: Props) {

  return (
    <div className="
      w-72
      border-l
      border-zinc-800
      p-4
      overflow-y-auto
    ">

      <h3 className="
        text-lg
        font-semibold
        mb-4
      ">
        Live Presence
      </h3>

      <div className="
        space-y-3
      ">

        {users.map(
          (user) => (

            <div
              key={user}
              className="
                bg-zinc-900
                rounded-lg
                p-3
              "
            >

              <div className="
                font-medium
              ">
                {user}
              </div>

              <div className="
                text-sm
                text-zinc-400
              ">
                {cursors[user]
                  || "Idle"}
              </div>

            </div>
          )
        )}
      </div>
    </div>
  );
}

export default PresencePanel;