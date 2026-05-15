
document.getElementById('title').innerHTML = "Learn Java"
document.getElementById('title').style.color = "aqua"

document.getElementById('btn').addEventListener('click', function(){
    document.getElementById('image').src = './image2.png';
});

const person1 = {
    firstname: "abebe",
    lastname: "debash",
    age: 23,
    gender: "m"
    
};

const person2 = {
    firstname: "kebede",
     lastname: "debash",
    age: 42,
    gender: "m",
    fullName: function(){
        return this.firstname + " " + this.lastname;
    },
    eat: function(){
        return "Eating..."
    }
};


let fullName = "abebe debash"

 console.log(fullName.toUpperCase())
 console.log(fullName.trim())

 console.log(Math.floor(Math.random() *100))

 let a=20, b=40

 a>b ?console.log("Correct"):console.log("Incorrect")

 let name = null
 console.log( name??"Guest")

 let Day = 4;
 switch(Day){
    case 0:
        console.log("mon")
        break
    case 1:
        console.log("tue")
        break
    case 2:
        console.log("wed")
        break
    case 3:
        console.log("thu")
        break
    case 4:
        console.log("fri")
        break
    case 5:
        console.log("sat")
        break
    case 6:
        console.log("sun")
        break
    }
