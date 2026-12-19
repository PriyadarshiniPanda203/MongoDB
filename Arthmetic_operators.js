//! Arthmetic Operators

// 1.Sadd
// 2.$subtract
// 3.$multiply
// 4.$divide


//? 1.$add:--it is used to add the values
// it is used in projection arguements
//add v1,v2
//?syntax:---({}, {addititon: {d:["$vi", v2]}})

db.emp.find()
//Add 500 to the salaries
db.emp.find(
    {},
    {
      _id:0,sal:1,
      bonus:{
        $add:["$sal",500]
      }
    }
)
//Task1--->add 2000 to the Commission, ename

//?$subtract:---used to subtract the values/Field values
//?syntax:---({}, {subtraction:{$subtract: ["$v1", v2]}})

//subtract 200 from salaries
db.emp.find(
    {},
    {
        _id:0,sal:1,
        penalty: {
            $subtract: ["$sal",200]
        }
    }
)