import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { OrderStatus } from "../backend";
import type { Order, PlaceOrderRequest } from "../types";

export function useOrders(token: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["orders", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const result = await actor.getAllOrders(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!actor && !isFetching && !!token,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: PlaceOrderRequest) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.placeOrder(req);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      token,
      orderId,
      status,
    }: {
      token: string;
      orderId: string;
      status: OrderStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.updateOrderStatus(token, orderId, status);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
}

export function useAdminLogin() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: { email: string; password: string }) => {
      if (!actor) throw new Error("Actor not available");
      // Backend adminLogin accepts (username, password) — email is used as username
      const result = await actor.adminLogin(email, password);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.subscribeNewsletter(email);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
  });
}

export function useUserOrders(token: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["userOrders", token],
    queryFn: async () => {
      if (!actor || !token) return [];
      const result = await actor.getUserOrders(token);
      if (result.__kind__ === "ok") return result.ok;
      return [];
    },
    enabled: !!actor && !isFetching && !!token,
  });
}

export { OrderStatus };
