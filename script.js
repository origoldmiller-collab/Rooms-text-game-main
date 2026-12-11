
document.getElementById("tester").addEventListener("click", reset);
document.getElementById("response").addEventListener("change", InterpResponse)

function InterpResponse(){
    //Get data from the page and format it
    let response = document.getElementById("response").value.toLowerCase()
    console.log(response)

    actionGoTo = curentRoom.arrOfActions.filter( (element) => {
        return response.includes(element.tag)
    })

    curentRoom[actionGoTo[0].functionGoTo]()
    
}


function reset(){
    console.clear()
    arrOfRooms.push(new Room())
    curentRoom = arrOfRooms[0];
    console.log(curentRoom.description)
}