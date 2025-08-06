import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { map } from "rxjs/operators";
import { AuthActions } from "./actions-types";

@Injectable()
export class AuthEffects {
  login$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(AuthActions.login),
        map((action) =>
          localStorage.setItem("user", JSON.stringify(action.user))
        )
      );
    },
    { dispatch: false }
  );

  logout$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(AuthActions.logout),
        map((action) => {
          localStorage.removeItem("user");
          this.router.navigateByUrl("/login");
        })
      );
    },
    { dispatch: false }
  );

  constructor(private actions$: Actions, private router: Router) {
    // actions$.subscribe((action) => {
    //   if (action.type === "[Login Page] User Login") {
    //     localStorage.setItem("user", JSON.stringify(action["user"]));
    //   }
    // });
  }
}
