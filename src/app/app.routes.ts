import { Routes } from '@angular/router';
import { HomeComponent } from '../sections/component/home/home.component';
import { AboutmeComponent } from '../sections/component/aboutme/aboutme.component';
import { SkillsComponent } from '../sections/component/skills/skills.component';
import { ProgectsComponent } from '../sections/component/progects/progects.component';

import { EducationComponent } from '../sections/component/education/education.component';
import { ContectComponent } from '../sections/component/contect/contect.component';

export const routes: Routes = [
  { path: "home", component: HomeComponent },
  { path: "aboutme", component: AboutmeComponent },
  { path: "skills", component: SkillsComponent },
  { path: "projects", component: ProgectsComponent },

  { path: "education", component: EducationComponent },
  { path: "contact", component: ContectComponent },
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "**", component: HomeComponent }
];
