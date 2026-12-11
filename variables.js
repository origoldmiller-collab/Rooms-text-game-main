class Word{
    constructor(tag, funct){
        this.tag = tag
        this.functionGoTo = funct;
    }
}

let arrOfRooms = [];
let curentRoom;
let arrOfBaseActions = [new Word("see","lookAround"),new Word("look around","lookAround"), new Word("inspect room","lookAround"),new Word("search","lookAround"),new Word()]