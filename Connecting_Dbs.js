//! TO CHECK MONGODB VERSION --> mongod --version

//? To connect with mongodb shell --> mongosh

//? To clear the screen --> cls

//? To see databases --> show dbs / show databases

//? To create db --> use db


//? To create collection-Explicitly --> db.createCollection("shell")

//? To see collection --> show tables / show collections

//? To create collection - Implicitly 
/**--> db.university.insert({"name":"mongo"})*/


//? Create collection

db.createCollection("stud details")

// db.stud details.find()//error

//?getCollection()-->access the space/hypen/any special chracters in db name

db.getCollection("stud details").find();



//?rename collection

// stud--->student

db.stud.renameCollection("student")

// stud details-->student_details

db.getCollection("stud details").renameCollection("student_info")