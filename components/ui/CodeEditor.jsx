// "use client"; // needed for Next.js 13+ app directory

// import { useState } from "react";
// import Editor from "@monaco-editor/react";

// export default function CodeEditor({ language = "javascript", value = "", onChange }) {
//   const [code, setCode] = useState(value);

//   const handleEditorChange = (newValue) => {
//     setCode(newValue);
//     if (onChange) onChange(newValue);
//   };

//   return (
//     <Editor
//       height="400px"
//       defaultLanguage={language}
//       defaultValue={code}
//       onChange={handleEditorChange}
//       theme="vs-dark"
//     />
//   );
// }

"use client";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const CodeEditor = ({ value, onChange, readOnly = false, className }) => {
  return (
    <div className={cn("relative", className)}>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        placeholder={readOnly ? "Improved code will appear here..." : "Paste your code here..."}
        className={cn(
          "font-mono text-sm min-h-[400px] resize-none bg-muted/30",
          readOnly && "cursor-default"
        )}
        spellCheck={false}
      />
    </div>
  );
};

export default CodeEditor;
