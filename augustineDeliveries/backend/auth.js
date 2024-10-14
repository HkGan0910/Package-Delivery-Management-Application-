const {admin} = require('./crud');

const authDB = admin.firestore();

/**
 * Function to save the authentication details to Firestore
 * @param {string} username - The username of the user
 * @param {string} password - The password of the user
 */
async function saveAuthDetailsToFirestore(username, password) {
    await authDB.collection('Authentication').doc().set({
        username : username,
        password : password,
    });
}


async function authenticate(username, password) {
    const authDetails = await authDB.collection('Authentication').where('username', '==', username).where('password', '==', password).get();
    if(authDetails.empty){
        return false;
    }
    else{
        return true;
    }
    
}
module.exports = {saveAuthDetailsToFirestore , authenticate};


