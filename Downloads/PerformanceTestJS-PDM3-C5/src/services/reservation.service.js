import { http } from "@/api/http";

export const getReservations =
  () =>
    http.get("/reservations");

export const createReservation =
  (data) =>
    http.post(
      "/reservations",
      data
    );

export const updateReservation =
  (id, data) =>
    http.put(
      `/reservations/${id}`,
      data
    );

export const deleteReservation =
  (id) =>
    http.delete(
      `/reservations/${id}`
    );

export const getSpaces =
  () =>
    http.get("/spaces");

export const createSpace =
  (data) =>
    http.post("/spaces", data);

export const updateSpace =
  (id, data) =>
    http.put(`/spaces/${id}`, data);

export const deleteSpace =
  (id) =>
    http.delete(`/spaces/${id}`);