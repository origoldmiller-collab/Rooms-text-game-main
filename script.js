
document.getElementById("tester").addEventListener("click", reset);
document.getElementById("response").addEventListener("change", InterpResponse);
const textConsole = document.getElementById("console");

function InterpResponse(){
    //Get data from the page and format it
    let response = document.getElementById("response").value.toLowerCase()
    print(response)

    actionGoTo = curentRoom.arrOfActions.filter( (element) => {
        return response.includes(element.tag)
    })

    curentRoom[actionGoTo[0].functionGoTo]()
    
}

function reset(){
    textConsole.innerHTML = ""
    arrOfRooms.push(new Room())
    curentRoom = arrOfRooms[0];
    print(curentRoom.description)
}

function print(str){
    textConsole.innerHTML += str + "<br>" + "<br>"
}