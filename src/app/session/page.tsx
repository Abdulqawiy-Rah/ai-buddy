"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dropzone, DropzoneContent, DropzoneEmptyState } from "@/components/ui/shadcn-io/dropzone";
import { toast } from "sonner";

export default function Session() {
  const router = useRouter();
  const [studyMaterial, setStudyMaterial] = useState("");
  const [files, setFiles] = useState<File[] | undefined>();

  const handleAskAI = () => {
    const text = studyMaterial.trim();

    if (!text || text.length <= 30) {
      toast.error("No text provided or add more text 😡");
      return;
    }

    // if (studyMaterial.trim()) {
    //   // Store in sessionStorage for next page
    //   sessionStorage.setItem("studyMaterial", studyMaterial);
    //   router.push("/sessions");
    // }
  };

  const handleDrop = (files: File[]) => {
    console.log(files);
    setFiles(files);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black-800 mb-1">AI Study Buddy</h1>
          <p className="text-[#4c739a]">Paste your notes, articles, or any text to get instant answers.</p>
        </div>

        {/* Input Card */}
        <Tabs defaultValue="text">
          <TabsList>
            <TabsTrigger value="text">Paste Text</TabsTrigger>
            <TabsTrigger value="doc">Upload Document</TabsTrigger>
          </TabsList>

          <TabsContent value="text">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <textarea value={studyMaterial} onChange={(e) => setStudyMaterial(e.target.value)} placeholder="Paste your study material here..." className="form-input w-full h-64 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-500" />
            </div>
          </TabsContent>

          <TabsContent value="doc">
            <Dropzone accept={{ ".pdf": [] }} onDrop={handleDrop} onError={console.error} src={files}>
              <DropzoneEmptyState />
              <DropzoneContent />
            </Dropzone>
          </TabsContent>
        </Tabs>

        <button onClick={handleAskAI} disabled={!studyMaterial.trim()} className="w-full mt-6 bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition flex items-center justify-center gap-2">
          Ask AI
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
