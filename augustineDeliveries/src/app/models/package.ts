export class Package{
    _id: string;
    package_id: string;
    package_title: string;
    package_weight: number;
    package_destination: string;
    package_description: string;
    package_isAllocated: boolean;
    driver_id: string;
    package_createdAt: string;


    constructor() {
        this._id = '';
        this.package_id = '';
        this.package_title = '';
        this.package_weight = 0;
        this.package_destination = '';
        this.package_description = '';
        this.package_isAllocated = false;
        this.driver_id = '';
        this.package_createdAt = '';
    }
}