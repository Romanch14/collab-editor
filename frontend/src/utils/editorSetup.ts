export function setupEditorListeners({
  editor,
  socketRef,
  lastCursorEmitRef,
  isRemoteChangeRef,
  setDocument,
  setIsTyping,
  versionRef,
  username,
}: any) {

  // CURSOR TRACKING
  editor.onDidChangeCursorPosition(
    (e: any) => {

      if (!socketRef.current)
        return;

      const now =
        Date.now();

      if (
        now -
          lastCursorEmitRef.current <
        100
      ) {
        return;
      }

      lastCursorEmitRef.current =
        now;

      const fullPosition =
        `Line ${e.position.lineNumber}, Col ${e.position.column}`;

      socketRef.current.emit(
        "cursor-position",
        fullPosition
      );
    }
  );

  // REALTIME OPS
  editor.onDidChangeModelContent(
    (event: any) => {

      if (
        isRemoteChangeRef.current
      )
        return;

      const value =
        editor.getValue();

      setDocument(value);

      setIsTyping(true);

      event.changes.forEach(
        (change: any) => {

          versionRef.current++;

          socketRef.current?.emit(
            "send-changes",
            {
              version:
                versionRef.current,

              clientId:
                username,

              text:
                change.text,

              range: {
                startLine:
                  change.range
                    .startLineNumber,

                startColumn:
                  change.range
                    .startColumn,

                endLine:
                  change.range
                    .endLineNumber,

                endColumn:
                  change.range
                    .endColumn,
              },
            }
          );
        }
      );

      socketRef.current?.emit(
        "typing"
      );
    }
  );
}