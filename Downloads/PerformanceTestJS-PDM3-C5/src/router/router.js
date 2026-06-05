import loginView from "@/views/loginView";
import homeView from "@/views/homeView";
import reservationView from "@/views/reservationView";
import reservationFormView from "@/views/reservationFormView";
import spaceView from "@/views/spaceView";
import { isAuthenticated } from "@/utils";
import { isAdmin } from "@/utils";

const routes = {
  "/": loginView,
  "/home": homeView,
  "/reservations": reservationView,
  "/reservations/new": reservationFormView,
  "/spaces": spaceView,
};

export const navigateTo = (path) => {
  history.pushState({}, "", path);
  router();
};

export const router = () => {
  const app = document.querySelector("#app");

  let path = window.location.pathname;

  const view = routes[path] || loginView;

  app.innerHTML = view();
  
};

window.addEventListener("popstate", router)
 
