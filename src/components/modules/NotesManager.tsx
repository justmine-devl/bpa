"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, FileText, Trash2, Lock, Unlock } from "lucide-react";
import { useNotes } from "@/hooks/useNotes";
import { useToast } from "@/hooks/use-toast";
import RichTextEditor from "@/components/modules/RichTextEditor";
import { motion, AnimatePresence } from "framer-motion";

export default function NotesManager() {
  const { notes, isLoading, createNote, updateNote, deleteNote } = useNotes();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNote, setActiveNote] = useState<any>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateNote = async () => {
    try {
      const newNote = await createNote({
        title: "Untitled Note",
        content: "<p>Start writing...</p>",
      });
      setActiveNote(newNote);
      setIsCreating(false);
    } catch (e) {
      toast.error("Failed to create note");
    }
  };

  const handleUpdateNote = async (updates: any) => {
    if (!activeNote) return;
    try {
      await updateNote({ id: activeNote.id, updates });
    } catch (e) {
      toast.error("Failed to save changes");
    }
  };

  if (isLoading) return <div className="flex justify-center p-12">Loading notes...</div>;

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Sidebar - Notes List */}
      <div className="w-80 flex flex-col gap-4 overflow-hidden">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search notes..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button size="icon" onClick={handleCreateNote}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          <AnimatePresence>
            {notes?.map((note) => (
              <motion.div 
                key={note.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setActiveNote(note)}
                className={cn(
                  "p-3 rounded-xl cursor-pointer transition-all group flex flex-col gap-1",
                  activeNote?.id === note.id 
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 border-l-4 border-indigo-500" 
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800 border-l-4 border-transparent"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium truncate">{note.title}</span>
                  {note.isVault && <Lock className="h-3 w-3 opacity-50" />}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {note.content.replace(/<[^>]*>/g, "")}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col overflow-hidden shadow-sm">
        {activeNote ? (
          <>
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <Input 
                className="text-xl font-bold border-none p-0 h-auto focus-visible:ring-0"
                value={activeNote.title}
                onChange={(e) => {
                  setActiveNote({...activeNote, title: e.target.value});
                  handleUpdateNote({ title: e.target.value });
                }}
              />
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
                  onClick={() => deleteNote(activeNote.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Delete
                </Button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <RichTextEditor 
                content={activeNote.content} 
                onChange={(val) => {
                  setActiveNote({...activeNote, content: val});
                  handleUpdateNote({ content: val });
                }} 
              />
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12 text-muted-foreground">
            <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 opacity-20" />
            </div>
            <h3 className="text-lg font-medium">No Note Selected</h3>
            <p className="text-sm max-w-xs mx-auto">Select a note from the sidebar or create a new one to start writing.</p>
          </div>
        )}
      </div>
    </div>
  );
}