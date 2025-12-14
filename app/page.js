"use client";
import { startTransition, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Loader2, Wand2 } from "lucide-react";
import CodeEditor from "@/components/ui/CodeEditor";
import { toast, Toaster } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import ThemeSlider from "@/components/ThemeSlider";
import ThemeToggleButton from "@/components/ThemeToggleButton";
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Home() {
  const [description, setDescription] = useState("");
  const [inputCode, setInputCode] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [codeExtracting, setCodeExtracting] = useState(false);
  const [improvedCode, setimprovedCode] = useState("");
  const [feedback, setfeedback] = useState("");

  async function handleFileUpload(e) {
    const file = e.target.files[0];

    if (!file) {
      toast.error("No file selected");
      return;
    }

    const fileName = file.name;
    const extension = fileName.split(".").pop().toLowerCase(); // will work on.

    const directReadableFile = [
      "js",
      "jsx",
      "ts",
      "tsx",
      "py",
      "java",
      "cpp",
      "c",
      "html",
      "css",
    ];

    // we got a code file as an input
    if (directReadableFile.includes(extension)) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileContent = event.target.result;
        setInputCode(fileContent);
        toast.success("File uploaded successfully");
      };
      reader.readAsText(file);
    } // We got a jpg, png, pdf, docx, etc file as an input
    else {
      const imageProcessedCode = await inputImageProcessing(file);
      toast.success("Image uploaded and Code Extracted successfully");
      setInputCode(imageProcessedCode);
    }
  }

  async function inputImageProcessing(file) {
    setCodeExtracting(true);
    const base64 = await fileToBase64(file);

    const res = await fetch("/api/ImageProcessing", {
      method: "POST",
      body: JSON.stringify({
        image: base64,
        type: file.type,
      }),
    });

    const data = await res.json();
    // console.log(data);
    setCodeExtracting(false);
    return data.code;
  }

  async function analyzeCode(e) {
    setIsAnalyzing(true);

    const file = description + "\n" + inputCode;

    const res = await fetch("/api/analyzeCode", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ file }),
    });

    let data = { info: "", code: "" };

    try {
      data = await res.json();
    } catch (err) {
      console.error("Failed to parse response:", err);
    }

    setfeedback(data.info);
    setimprovedCode(data.code);

    setIsAnalyzing(false);
  }

  const handleFormat = async () => {
    toast("Under Construction");
    return;
  };

  const handleRemove = () => {
    toast("Under Contruction");
    return;
  };

  const handleCopy = async () => {
    if (!improvedCode) {
      toast?.error?.("Nothing to copy");
      return;
    }

    try {
      await navigator.clipboard.writeText(improvedCode);
      toast?.success?.("Copied to clipboard");
    } catch (err) {
      toast?.error?.("Copy failed");
    }
  };

  return (
    <div className=" min-h-screen flex flex-col items-center bg-background">
      <div className=" min-w-full flex items-center justify-center bg-foreground border-b border-color">
        <header className=" flex justify-center items-center bg-foreground min-w-[1400px] px-4 py-1">
          <div className="container py-4 flex items-center justify-between">
            <h1 className=" text-foreground text-2xl font-bold">
              CodeMentor AI
            </h1>
          </div>

          <div>
            {/* <ThemeSlider /> */}
            <ThemeToggleButton />
          </div>
        </header>
      </div>

      <main className="container p-4 max-w-[1400px]">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-foreground border border-color rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Input</h2>

              <div>
                <label className="block text-muted-foreground text-sm font-medium  mb-2">
                  Upload File
                </label>

                <div className="flex gap-2 items-center justify-center">
                  <Input
                    type="file"
                    className="flex-1 border border-color px-5 text-foreground bg-background hover:cursor-pointer"
                    onChange={handleFileUpload}
                  />

                  {codeExtracting ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className={" min-h-10 extration-button disabled"}
                    >
                      <Spinner />
                      Extracting...
                    </Button>
                  ) : (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleRemove}
                      className={" min-h-10 cancel-button"}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Description (Optional)
                </label>

                <Textarea
                  placeholder="Describe what this code does or what you want to improve..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className={" resize-none"}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-muted-foreground">
                    Code Editor
                  </label>

                  <div className=" space-x-2">
                    {/* Clear Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setInputCode("");
                        setDescription("");
                      }}
                      className={" custom-button"}
                    >
                      Clear
                    </Button>

                    {/* // Format Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className={" custom-button"}
                      onClick={handleFormat}
                    >
                      Format
                    </Button>
                  </div>
                </div>
                <CodeEditor value={inputCode} onChange={setInputCode} />
              </div>

              <Button
                onClick={analyzeCode}
                disabled={isAnalyzing}
                className="w-full bg-blue-primary hover:cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze Code
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            <div className="bg-foreground border border-color rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Output</h2>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  AI Feedback
                </label>

                <Textarea
                  value={feedback}
                  readOnly
                  placeholder="AI feedback will appear here..."
                  rows={8}
                  className="resize-none"
                />
              </div>

              <div>
                <div className=" flex justify-between items-center my-2">
                  <label className="block text-sm font-medium text-muted-foreground">
                    Improved Code
                  </label>

                  <div>
                    {/* Copy Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                      className={" custom-button bg-amber-300"}
                    >
                      Copy
                    </Button>

                    {/* Clear Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setimprovedCode("");
                        setfeedback("");
                      }}
                      className={" custom-button bg-amber-300"}
                    >
                      Clear
                    </Button>
                  </div>
                </div>
                <CodeEditor value={improvedCode} onChange={() => { }} readOnly />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Toast Renderer */}
      <Toaster position="top-center" richColors />
    </div>
  );
}
