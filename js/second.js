
document.getElementById('title').innerHTML = "Learn Java"
document.getElementById('title').style.color = "aqua"

document.getElementById('btn').addEventListener('click', function(){
    document.getElementById('image').src = './image2.png++`'
})

const person1 = {
    firstname: "abebe",
    lastname: "debash",
    age: 23,
    gender: "m"
}

const person2 = {
    firstname: "kebede",
     lastname: "debash",
    age: 42,
    gender: "m",

    fullName: Function(){
        return this.firstname + ""+ this.lastname
    },
    eat: function(){
        return "Eating...."
    }
}