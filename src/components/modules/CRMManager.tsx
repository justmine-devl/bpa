"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Search, MessageSquare, Calendar, User, Mail, Phone } from "lucide-react";
import { useCRM } from "@/hooks/useCRM";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";

export default function CRMManager() {
  const { contacts, isLoading, addContact, logInteraction } = useCRM();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeContact, setActiveContact] = useState<any>(null);
  const [interactionNote, setInteractionNote] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newContact, setNewContact] = useState({ name: "", relationship: "", notes: "" });

  const handleAddContact = async () => {
    try {
      await addContact(newContact);
      setIsDialogOpen(false);
      setNewContact({ name: "", relationship: "", notes: "" });
      toast.success("Contact saved!");
    } catch (e: any) {
      toast.error(e.message || "Failed to add contact");
    }
  };

  const handleLogInteraction = async () => {
    if (!interactionNote) return;
    try {
      await logInteraction({ contactId: activeContact.id, note: interactionNote });
      setInteractionNote("");
      toast.success("Interaction logged!");
    } catch (e: any) {
      toast.error(e.message || "Failed to log interaction");
    }
  };

  const filteredContacts = contacts?.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.relationship?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) return <div className="flex justify-center p-12">Loading contacts...</div>;

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6">
      {/* Contacts List */}
      <div className="w-80 flex flex-col gap-4 overflow-hidden">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search contacts..." 
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="icon" className="shrink-0">
                <UserPlus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Contact</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input 
                    value={newContact.name} 
                    onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                    placeholder="e.g. Jane Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Relationship</Label>
                  <Input 
                    value={newContact.relationship} 
                    onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                    placeholder="e.g. Mentor, Client, Friend" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Notes</Label>
                  <Input 
                    value={newContact.notes} 
                    onChange={(e) => setNewContact({...newContact, notes: e.target.value})}
                    placeholder="Key things to remember..." 
                  />
                </div>
                <Button className="w-full" onClick={handleAddContact}>Save Contact</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          <AnimatePresence>
            {filteredContacts?.map((contact) => (
              <motion.div 
                key={contact.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setActiveContact(contact)}
                className={cn(
                  "p-3 rounded-xl cursor-pointer transition-all group flex items-center gap-3",
                  activeContact?.id === contact.id 
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400 border-l-4 border-indigo-500" 
                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800 border-l-4 border-transparent"
                )}
              >
                <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold">
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{contact.name}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{contact.relationship || "No relationship set"}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Contact Detail View */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col overflow-hidden shadow-sm">
        {activeContact ? (
          <>
            <div className="p-8 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-2xl font-bold">
                    {activeContact.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{activeContact.name}</h3>
                    <p className="text-muted-foreground flex items-center gap-2">
                      <User className="h-3 w-3" /> {activeContact.relationship || "Contact"}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="h-fit">
                  {activeContact.interactions?.[0]?.date 
                    ? `Last contact: ${format(new Date(activeContact.interactions[0].date), "MMM d")}` 
                    : "No interactions yet"}
                </Badge>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-zinc-200 dark:border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> Key Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Birthday:</span>
                      <span className="font-medium">{activeContact.birthday ? format(new Date(activeContact.birthday), "MMM d, yyyy") : "Not set"}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Notes:</span>
                      <span className="font-medium text-right max-w-[200px]">{activeContact.notes || "None"}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-zinc-200 dark:border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" /> Log Interaction
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input 
                        placeholder="What did you talk about?" 
                        value={interactionNote}
                        onChange={(e) => setInteractionNote(e.target.value)}
                        className="text-xs"
                      />
                      <Button size="sm" onClick={handleLogInteraction}>Log</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" /> Interaction History
                </h4>
                <div className="space-y-3">
                  {activeContact.interactions?.map((interaction: any, i: number) => (
                    <div key={i} className="flex gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-800">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs font-medium">{interaction.note}</p>
                        <p className="text-[10px] text-muted-foreground">{format(new Date(interaction.date), "MMM d, yyyy • h:mm a")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-12 text-muted-foreground">
            <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
              <User className="h-8 w-8 opacity-20" />
            </div>
            <h3 className="text-lg font-medium">No Contact Selected</h3>
            <p className="text-sm max-w-xs mx-auto">Select a contact from the vault or add someone new to track your interactions.</p>
          </div>
        )}
      </div>
    </div>
  );
}