// objects

let students={
    name:'murad',
    fathername:'fareed ahmed ',
    cnic:3796837939834,
}

// console.log(students);
// console.log(students.fathername);

// object andr  aik array of object bnani ha 
let student={
    name:'ali hamza',
    fname:'murad',
    course:[
        {
            subject:'wp',
            cgpa:3
        },
        {
            subject:'AI',
            cgpa:4
        },
    ],
   
        }
        // console.log(student.greet());
        console.log(student.fname);
       console.log(student.course[1].cgpa); 
       console.log(student.course[0].subject); 
       console.log(student);
    //    object ma se kisi chz ko delete krna ho to 
      delete student.sems;
    //   ye krny k bad isy print krvy
    console.log(student);
    // ab ja k console ma dkho ge to sems delete ho gy ahoga 
// Hm aik new aray bnaty hn jis ma hm kfi students k name enter krna chahty hn 
    

                            //ARRAY

    let data=['JAWAD','BADAR','WAQAS','AHSAN ','ALI']
    // console.log(data);      
    // array print ho rha ha . agr hm koi new entry krna chahtay hn array ma to ksy krny gy 
    data.push('murad');
    data.pop();

    // shift()array ma majood first element delete kr deta a 
    data.shift();
    console.log(data);
    // unshift() array k start ma aik new elemnt add krdeta ha 
    data.unshift('amir');
    console.log(data);

    //  splice()Index 1 par "Zain" add karo, aur 0 elements remove karo
    // data.splice(2,0,'haider ali');
    // console.log(data);

    // slice() Index 1 se lekar Index 3 tak (lekin 3 shamil nahi hoga)
    // let somedata=data.slice(1,3);
    // console.log(somedata);

    let inx=data.indexOf('WAQAS');
    console.log(inx);

    
    


    
    
    
    
       
        
        

