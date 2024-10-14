var admin = require('firebase-admin');
var serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

/**
 * Function to save the count of CRUD operations to Firestore
 */
async function saveCrudOpsToFirestore() {
    await db.collection('crudOps').doc().set({
         insert : 0,
         retrieve : 0,
         update : 0,
         delete : 0
    });
 }
 
 
 /**
  * Function to count the number of CRUD operations
  * @param {string} operation - The operation to be counted
*/
 async function countCrudOperations(operation) {
     await db.collection('crudOps').get().then((snapshot) => {
         snapshot.forEach((doc) => {
             crudCount = doc.data();
             crudCount[operation] += 1;
             updateCrudOpsToFirestore(crudCount);
             
         });
     }
     );
     
 }
 
 /**
  * Function to update the count of CRUD operations to Firestore
  * @param {object} crudCount - The object containing the count of CRUD operations
  */
 async function updateCrudOpsToFirestore(crudCount ) {
     const doc = await db.collection('crudOps').get();
 
     if (doc.empty) {
         saveCrudOpsToFirestore();
     }
     else{
 
     doc.forEach((doc) => {
         db.collection('crudOps').doc(doc.id).update(crudCount);
     }
     );
 
 }
 }

 module.exports = {db,countCrudOperations, saveCrudOpsToFirestore, updateCrudOpsToFirestore,admin};