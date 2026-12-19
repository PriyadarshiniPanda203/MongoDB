

db.emp.find()

//?Distinct:---

//it is used to get the unique/witout duplication of values
//syntax:--db.collectionName.distinct("field_name")

//get unique salaries
db.emp.distinct("sal")

//get unique deptno 
db.emp.distinct("deptno")

I

//!PROJECTION

//IT IS USED TO DISPLAY THE DETAILS
//find({filter), (projection), (options))
//PROJECION---->
//WE can include field names using 1,0
//1-->include, 0-->exclude


//?display ename, salaries
db.emp.find(
    {},
    {
      ename:1,sal:1
    }
)

db.emp.find(
   {},
   {
     _id:0,ename:1, sal:1
    }
)
//!Task : Display department name and Location of dept collection

//! Alias
//?Pit is used to give the alternate name
//?$--->used to point out the values
//sal---->salary

db.emp.find({},{
      ename:1, sal:1,_id:0
})


//? using alias
//--> salary: "$sal"
//"$sal"--->values of the sal field
db.emp.find(
    {},{
     _id:0,sal:1,Salary:"$sal"
    }
)

//! Task: Display empno-->employeeNumber ,comm-->commission ename