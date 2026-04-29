import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useCRM = () => {
  const queryClient = useQueryClient();

  const contactsQuery = useQuery({
    queryKey: ["contacts"],
    queryFn: async () => {
      const res = await fetch("/api/contacts");
      if (!res.ok) throw new Error("Failed to fetch contacts");
      return res.json();
    },
  });

  const addContactMutation = useMutation({
    mutationFn: async (contact: any) => {
      const res = await fetch("/api/contacts", {
        method: "POST",
        body: JSON.stringify(contact),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to add contact");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      toast.success("Contact added to vault!");
    },
  });

  const logInteractionMutation = useMutation({
    mutationFn: async ({ contactId, note }: { contactId: string; note: string }) => {
      const res = await fetch("/api/interactions", {
        method: "POST",
        body: JSON.stringify({ contactId, note }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Failed to log interaction");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      toast.success("Interaction logged!");
    },
  });

  return {
    contacts: contactsQuery.data,
    isLoading: contactsQuery.isLoading,
    addContact: addContactMutation.mutateAsync,
    logInteraction: logInteractionMutation.mutateAsync,
  };
};