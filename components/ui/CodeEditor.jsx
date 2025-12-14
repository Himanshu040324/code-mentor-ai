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
          "font-mono text-sm min-h-[400px] resize-none bg-background placeholder:text-muted-foregorund",
          readOnly && "cursor-default"
        )}
        spellCheck={false}
      />
    </div>
  );
};

export default CodeEditor;
