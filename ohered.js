class Queue{
    constructor(arr = []){
        this.arr = arr;
    }
    add(item){
        return this.arr.push(item);
    }
    get(){
        return this.arr.shift();
    }
    show(){
        return this.arr;
    }
}

let arrQueue = [1,3,4];
let queue = new Queue();

queue.add(1);
console.log(queue.show());
queue.add(2);
console.log(queue.show());
queue.get();
console.log(queue.show());

let queue2 = new Queue(arrQueue);

queue2.add(1);
console.log(queue2.show());
queue2.add(2);
console.log(queue2.show());
queue2.get();
console.log(queue2.show());