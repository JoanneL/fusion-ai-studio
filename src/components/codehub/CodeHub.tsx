import { useState } from "react";
import AIBuddyChat from "./AIBuddyChat";
import NotebookView from "./NotebookView";

const CodeHub = () => {
  const [notebookReady, setNotebookReady] = useState(false);

  if (!notebookReady) {
    return <AIBuddyChat onComplete={() => setNotebookReady(true)} />;
  }

  return <NotebookView />;
};

export default CodeHub;
