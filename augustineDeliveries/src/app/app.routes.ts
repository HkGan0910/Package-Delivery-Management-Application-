import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AddDriverComponent } from './add-driver/add-driver.component';
import { ListDriversComponent } from './list-drivers/list-drivers.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DeleteDriverComponent } from './delete-driver/delete-driver.component';
import { UpdateDriverComponent } from './update-driver/update-driver.component';
import { AddPackageComponent } from './add-package/add-package.component';
import { ListPackagesComponent } from './list-packages/list-packages.component';
import { DeletePackageComponent } from './delete-package/delete-package.component';
import { UpdatePackageComponent } from './update-package/update-package.component';
import { InvalidDataComponent } from './invalid-data/invalid-data.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { TranslateComponent } from './translate/translate.component';
import { TextToSpeechComponent } from './text-to-speech/text-to-speech.component';
import { DistanceCalculatorComponent } from './distance-calculator/distance-calculator.component';
import { AuthGuard } from './auth.guard';
import { LoginComponent } from './login/login.component';
import { SignUpComponent } from './sign-up/sign-up.component';

export const routes: Routes = [
    {path: '', component: DashboardComponent },
    {path: 'add-driver', component: AddDriverComponent ,canActivate: [AuthGuard]},
    {path: 'list-drivers', component: ListDriversComponent ,canActivate: [AuthGuard]},
    {path: 'delete-driver', component: DeleteDriverComponent ,canActivate: [AuthGuard]},
    {path: 'update-driver', component: UpdateDriverComponent, canActivate: [AuthGuard]},
    {path: 'add-package', component: AddPackageComponent ,canActivate: [AuthGuard]},
    {path: 'list-packages', component: ListPackagesComponent ,canActivate: [AuthGuard]},
    {path: 'delete-package', component: DeletePackageComponent ,canActivate: [AuthGuard]},
    {path: 'update-package', component: UpdatePackageComponent ,canActivate: [AuthGuard]},
    {path: 'invalid-data', component: InvalidDataComponent ,canActivate: [AuthGuard]},
    {path: 'statistics', component: StatisticsComponent ,canActivate: [AuthGuard]},
    {path: 'translate', component: TranslateComponent ,canActivate: [AuthGuard]},
    {path: 'text-to-speech', component: TextToSpeechComponent ,canActivate: [AuthGuard]},
    {path: 'distance-calculator' , component: DistanceCalculatorComponent ,canActivate: [AuthGuard]},
    {path: 'login' , component: LoginComponent},
    {path: 'sign-up', component: SignUpComponent},
    {path: '**' , component: PageNotFoundComponent ,canActivate: [AuthGuard]}

];
