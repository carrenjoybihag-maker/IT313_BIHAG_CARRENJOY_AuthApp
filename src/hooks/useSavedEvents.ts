import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addSaved, getSaved, removeSaved } from "../services/savedEvents";

export function useSavedEvents(userId: string | undefined) {
  return useQuery({
    queryKey: ["saved-events", userId],
    queryFn: () => getSaved(userId as string),
    enabled: Boolean(userId)
  });
}

export function useToggleSaved(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ eventId, isSaved }: { eventId: string; isSaved: boolean }) => {
      if (isSaved) {
        await removeSaved(userId, eventId);
      } else {
        await addSaved(userId, eventId);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-events", userId] });
    }
  });
}
