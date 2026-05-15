import {
  useState,
  useRef,
} from "react";

import { useNavigate }
from "react-router-dom";


import {
  useCollaborativeDocument,
}
from "./hooks/useCollaborativeDocument";

import {
  useAutosave,
}
from "./hooks/useAutosave";


import Topbar
from "./components/Topbar";

import {
  useDocumentWatcher,
}
from "./hooks/useDocumentWatcher";

import {
  setupEditorListeners,
}
from "./utils/editorSetup";

import { useUsername }
from "./hooks/useUsername";

import PresencePanel
from "./components/PresencePanel";

import Sidebar
from "./components/Sidebar";

import { useSocket }
from "./hooks/useSocket";

import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";

function App() {
  const { id } = useParams();
  const navigate =
  useNavigate();

  const username =
  useUsername();

  const {
      socket,
      socketRef,
    } = useSocket(
      username
    );

  const [document, setDocument] =
    useState("");

  const [isTyping, setIsTyping] =
    useState(false);

  const [users, setUsers] = useState<
    string[]
  >([]);


  const [showTyping, setShowTyping] =
    useState(false);

  const [typingUser, setTypingUser] =
    useState("");

  const [cursors, setCursors] =
    useState<
      Record<string, string>
    >({});
  const typingTimeoutRef =
    useRef<number | null>(null);

  const lastCursorEmitRef =
    useRef(0);


  const editorRef =
    useRef<any>(null);

  const isRemoteChangeRef =
    useRef(false);

  const versionRef =
    useRef(0);



  // JOIN DOCUMENT
      
 useDocumentWatcher({
    documentId: id,
    navigate,
  });

  useCollaborativeDocument({
  id,
  socket,
  username,
  editorRef,
  isRemoteChangeRef,
  setDocument,
  setUsers,
  setTypingUser,
  setShowTyping,
  typingTimeoutRef,
  setCursors,
});
  
useAutosave({
  isTyping,
  socket,
  document,
  setIsTyping,
});


  if (username === null) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="flex h-screen bg-zinc-950 text-white">

      <Sidebar
        documentId={id}
      />

      {/* MAIN */}
      <div className="
        flex-1
        flex
        flex-col
      ">


        <Topbar
          username={username}
          usersCount={users.length}
          showTyping={showTyping}
          typingUser={typingUser}
        />

        {/* CONTENT */}
        <div className="
          flex-1
          flex
          overflow-hidden
        ">

          {/* EDITOR */}
          <div className="flex-1">

           <Editor
            height="calc(100vh - 64px)"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={document}

          onMount={(editor) => {

            editorRef.current =
              editor;

            setupEditorListeners({
              editor,
              socketRef,
              lastCursorEmitRef,
              isRemoteChangeRef,
              setDocument,
              setIsTyping,
              versionRef,
              username,
            });
          }}
          />
          </div>

         
          <PresencePanel
            users={users}
            cursors={cursors}
          />
            
        
        </div>
      </div>
    </div>
  );
}

export default App;