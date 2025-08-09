import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { DefaultDataService, HttpOptions, HttpUrlGenerator } from "@ngrx/data";
import { Observable } from "rxjs";
import { pluck } from "rxjs/operators";
import { Course } from "../model/course";

@Injectable()
export class CourseDataService extends DefaultDataService<Course> {
  constructor(http: HttpClient, httpUrlGenerator: HttpUrlGenerator) {
    super("Course", http, httpUrlGenerator);
  }

  getAll(options?: HttpOptions): Observable<Course[]> {
    return this.http.get("api/courses").pipe(pluck("payload"));
  }
}
