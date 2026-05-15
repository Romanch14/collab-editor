type Props = {
  username: string;
  usersCount: number;
  showTyping: boolean;
  typingUser: string;
};

function Topbar({
  username,
  usersCount,
  showTyping,
  typingUser,
}: Props) {

  return (
    <div className="
      h-16
      border-b
      border-zinc-800
      flex
      items-center
      justify-between
      px-6
    ">

      <div>

        <h2 className="
          font-semibold
        ">
          Realtime Collaborative
          Editor
        </h2>

        <p className="
          text-sm
          text-zinc-400
        ">
          Logged in as{" "}
          {username}
        </p>

      </div>

      <div className="
        flex
        items-center
        gap-4
      ">

        <div className="
          bg-zinc-900
          px-3
          py-1
          rounded-lg
          text-sm
        ">
          👥 {usersCount} online
        </div>

        {showTyping && (

          <div className="
            text-sm
            text-green-400
          ">
            {typingUser}
            {" "}is typing...
          </div>
        )}
      </div>
    </div>
  );
}

export default Topbar;