"use client";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Loader2, Upload, Wand2, Settings } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CodeEditor from "@/components/ui/CodeEditor";

export default function Home() {
  return (
    <div className=" min-h-screen bg-background">
      <header className="border-b border-theme bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">CodeMentor AI</h1>
          {/* <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>API Settings</DialogTitle>
                <DialogDescription>
                  Enter your Gemini API key. Get one at{" "}
                  <a
                    href="https://aistudio.google.com/app/apikey"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Google AI Studio
                  </a>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  type="password"
                  placeholder="Enter Gemini API Key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </div>
            </DialogContent>
          </Dialog> */}
        </div>
      </header>

      <main className="container mx-auto p-4">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-card border border-theme rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Input</h2>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Upload File
                </label>
                <div className="flex gap-2 text-white">
                  <Input
                    type="file"
                    // onChange={handleFileUpload}
                    accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.html,.css"
                    className="flex-1"
                  />
                  <Button variant="outline" size="icon">
                    <Upload className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Description (Optional)
                </label>
                <Textarea
                  // placeholder="Describe what this code does or what you want to improve..."
                  placeholder={"Describe what this code does or what you want to improve..."}
                  // value={description}
                  // onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-muted-foreground">
                    Code Editor
                  </label>
                  <Button
                    variant="ghost"
                    size="sm"
                    // onClick={formatCode}
                  >
                    Format
                  </Button>
                </div>
                <CodeEditor
                // value={inputCode}
                // onChange={setInputCode}
                />
              </div>

              <Button
                // onClick={analyzeCode}
                // disabled={isAnalyzing}
                className="w-full"
              >
                {/* {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze Code
                  </>
                )} */}
              </Button>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            <div className="bg-card border border-theme rounded-lg p-4 space-y-4">
              <h2 className="text-lg font-semibold text-foreground">Output</h2>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  AI Feedback
                </label>
                <Textarea
                  // value={feedback}
                  readOnly
                  placeholder="AI feedback will appear here..."
                  rows={8}
                  className="resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Improved Code
                </label>
                <CodeEditor
                  // value={improvedCode}
                  onChange={() => {}}
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
