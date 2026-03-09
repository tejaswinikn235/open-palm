import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useWaitlistCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["waitlistCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getWaitlistCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useJoinWaitlist() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, string>({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.joinWaitlist(email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["waitlistCount"] });
    },
  });
}

export function useSceneDescriptions() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["sceneDescriptions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSceneDescriptions();
    },
    enabled: !!actor && !isFetching,
  });
}
