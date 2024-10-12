const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Driver = require('./models/driver');
const Package = require('./models/package');
const { Server } = require('socket.io');
const http = require('http');
const {db,countCrudOperations} = require('./crud');
const URL = 'mongodb://localhost:27017/augustineDeliveries';


async function connectDB() {
    try{
        await mongoose.connect(URL);
        return "Connected to MongoDB";
    }
    catch(err){
        return "Error connecting to MongoDB";
    }
}

connectDB(URL).then(console.log).catch((err) => console.log(err));


const server = http.createServer(app);

//socket.io server
const io = new Server(server);

// io.on('connection', (socket) => 
//     socket.on("AUD-USD", (AUD)=> io.emit("USD", AUD * 0.67))
// );


//to JSON data
app.use(express.json());

app.use(express.static('../dist/augustine-deliveries/browser'));

server.listen(8080);


//to get all Drivers
app.get('/api/drivers', async (req, res) => {
    try{
        console.log("GET Drivers request received");
        let drivers = await Driver.find().populate('assigned_packages');
        countCrudOperations('retrieve');
        res.status(200).json(drivers);
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
});

app.get('/api/drivers/num' , async (req, res) => {
    try{
        console.log("GET Drivers Num request received");
        let drivers = await Driver.find().populate('assigned_packages');
        res.status(200).json(drivers.length);
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

//to save a new Driver
app.post('/api/drivers', async (req, res) => {
    try {
        console.log("POST request received");
        const driver = new Driver({
             driver_name: req.body.driver_name,
             driver_department: req.body.driver_department,
             driver_license: req.body.driver_license,
             driver_isActive: req.body.driver_isActive,
             assigned_packages: req.body.assigned_packages   
         });
         console.log(driver);
         await driver.save();
        setTimeout(() => {
        countCrudOperations('insert');
        }, 1000);
        console.log("Crud operations counted");
        res.status(200).json({_id: driver._id , driver_id: driver.driver_id});
 
     } catch (error) {
         
         res.status(400).json(error);
     }
});

app.delete('/api/drivers/:id', async (req, res) => {
    try {
        console.log("DELETE request received");
        await Package.deleteMany({driver_id: req.params.id});
        await Driver.findByIdAndDelete(req.params.id);

        setTimeout(() => {
        countCrudOperations('delete');
        }, 1000);
        res.status(200).json({message: "Driver deleted"});
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.put('/api/drivers/:id', async (req, res) => {
    try {
        console.log("PUT request received");
        
        await Driver.findByIdAndUpdate(req.params.id, req.body,{runValidators: true});
        setTimeout(() => {
        countCrudOperations('update');
        }, 1000);
        res.status(200).json({message: "Driver updated"});
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.get('/api/packages', async (req, res) => {
    try{
        console.log("GET Packages request received");
        let packages = await Package.find();
        countCrudOperations('retrieve');
        res.status(200).json(packages);
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.get('/api/packages/num' , async (req, res) => {
    try{
        console.log("GET Packages Num request received");
        let packages = await Package.find();
        console.log(packages.length);
        res.status(200).json(packages.length);
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.post('/api/packages', async (req, res) => {
    try {
        console.log("POST request received");
        console.log(req.body);
        const package = new Package({
            package_title: req.body.package_title,
            package_weight: req.body.package_weight,
            package_destination: req.body.package_destination,
            package_description: req.body.package_description,
            package_isAllocated: req.body.package_isAllocated,
            driver_id: req.body.driver_id   
         });

         const driver = await Driver.findOne({_id : req.body.driver_id});
        driver.assigned_packages.push(package);
        console.log(package);
        await package.save();
        await driver.save();
        setTimeout(() => {
        countCrudOperations('insert');
        }, 1000);
        res.status(200).json({_id: package._id});
 
     } catch (error) {
         res.status(400).json(error);
     }
}
);

app.delete('/api/packages/:id', async (req, res) => {
    try {
        console.log("DELETE request received");
        await Package.findByIdAndDelete(req.params.id);

        setTimeout(() => {
        countCrudOperations('delete');
        }, 1000);

        res.status(200).json({message: "Package deleted"});
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.put('/api/packages/:id', async (req, res) => {
    try {
        console.log("PUT request received");
        await Package.findByIdAndUpdate(req.params.id, req.body,{runValidators: true});
        setTimeout(() => {
        countCrudOperations('update');

        }, 1000);
        res.status(200).json({message: "Package updated"});
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);

app.get('/api/statistics', async (req, res) => {
    try{
        console.log("GET request received(Stats)");
        const crudOps = await db.collection('crudOps').get();
        const crudCount = crudOps.docs[0].data();
        console.log(crudCount);


        res.status(200).json(crudCount);
    }
    catch(err){
        res.status(404).json({message: err.message});
    }
}
);



