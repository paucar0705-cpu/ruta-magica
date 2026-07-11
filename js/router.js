const VALID_ROUTES = new Set([
  "welcome",
  "login",
  "create-profile",
  "destinations",
  "home",
  "map",
  "missions",
  "place-detail",
  "experiences",
  "achievement",
  "profile",
]);

export function currentRoute() {
  const requested = window.location.hash.replace(/^#\/?/, "");
  return VALID_ROUTES.has(requested) ? requested : "welcome";
}

export function navigate(route) {
  const safeRoute = VALID_ROUTES.has(route) ? route : "welcome";
  if (currentRoute() === safeRoute) {
    window.dispatchEvent(new Event("routechange"));
    return;
  }
  window.location.hash = `#/${safeRoute}`;
}

export function startRouter(render) {
  const handleRoute = () => {
    render(currentRoute());
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("routechange", handleRoute);
  handleRoute();
}
