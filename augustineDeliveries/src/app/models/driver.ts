export class Driver {
    _id: string;
    driver_id: string;
    driver_name: string;
    driver_department: string;
    driver_license: string;
    driver_isActive: boolean;
    driver_createdAt: string;
    assigned_packages: Array<Driver>;


    constructor() {
        this._id = '';
        this.driver_id = '';
        this.driver_name = '';
        this.driver_department = '';
        this.driver_license = '';
        this.driver_isActive = false;
        this.driver_createdAt = '';
        this.assigned_packages = [];


    }
    
}