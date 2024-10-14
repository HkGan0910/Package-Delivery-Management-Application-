import { HttpClient , HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Driver } from './models/driver';
import { Package } from './models/package';
import { io ,Socket} from 'socket.io-client';

const API_URL = '/api';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type': 'application/json'
  })
};

const socket = io();

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor(private http: HttpClient ) { }

  createDriver(driver : Driver){
    return this.http.post(API_URL + '/drivers', driver,httpOptions);
  }

  getDrivers(){
    return this.http.get(API_URL + '/drivers');
  }

  getDriversNum(){
    return this.http.get(API_URL + '/drivers/num');
  }

  deleteDriver(driver_id: string){
    return this.http.delete(API_URL + '/drivers/' + driver_id, httpOptions);
  }

  updateDriver(driver_id: string , driver_license: string, driver_department: string){
    return this.http.put(API_URL + '/drivers/' + driver_id, {driver_license, driver_department}, httpOptions);
  }

  createPackage(pkg : Package){
    return this.http.post(API_URL + '/packages', pkg, httpOptions);
  }

  getPackages(){
    return this.http.get(API_URL + '/packages');
  }
  
  getPackagesNum(){
    return this.http.get(API_URL + '/packages/num');
  }

  deletePackage(package_id: string){
    return this.http.delete(API_URL + '/packages/' + package_id, httpOptions);
  }

  updatePackage(package_id: string, package_destination: string){
    return this.http.put(API_URL + '/packages/' + package_id, {package_destination}, httpOptions);
  }

  getStats(){
    return this.http.get(API_URL + '/statistics');
  }


  login(username: string, password: string){
    return this.http.post(API_URL + '/login', {username, password}, httpOptions);
  }

  signUp(username: string, password: string , confirmPassword: string){
    return this.http.post(API_URL + '/signup', {username, password,confirmPassword}, httpOptions);
  }
}
