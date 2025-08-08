import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { concatMap, map } from "rxjs/operators";
import { CourseActions } from "./action-types";
import { allCoursesLoaded } from "./course.actions";
import { CoursesHttpService } from "./services/courses-http.service";

@Injectable()
export class CoursesEffects {
  loadCourses$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(CourseActions.loadAllCourses),
      concatMap((action) => this.coursesHttp.findAllCourses()),
      map((courses) => allCoursesLoaded({ courses }))
    );
  });

  saveCourse$ = createEffect(
    () => {
      return this.actions$.pipe(
        ofType(CourseActions.courseUpdated),
        concatMap((action) =>
          this.coursesHttp.saveCourse(action.update.id, action.update.changes)
        )
      );
    },
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private coursesHttp: CoursesHttpService
  ) {}
}
