import { createActionGroup, emptyProps, props } from "@ngrx/store";

export const LoginActions = createActionGroup({
  source: "Login",
  events: {
    "Load Logins": emptyProps(),
    "Load Logins Success": props<{ data: unknown }>(),
    "Load Logins Failure": props<{ error: unknown }>(),
  },
});
