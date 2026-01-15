// ==========================================
// 1. QUEUE IMPLEMENTATIONS
// ==========================================

// --- Array-based Queue (Fixed Size) ---
class ArrayQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.items = new Array(capacity);
        this.head = 0;
        this.tail = 0;
        this.size = 0;
    }

    enqueue(element) {
        if (this.size === this.capacity) return "Error: Queue Full";
        this.items[this.tail] = element;
        this.tail = (this.tail + 1) % this.capacity; // Circular logic
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) return "Error: Queue Empty";
        const item = this.items[this.head];
        this.items[this.head] = undefined;
        this.head = (this.head + 1) % this.capacity;
        this.size--;
        return item;
    }

    peek() {
        return this.isEmpty() ? "Queue Empty" : this.items[this.head];
    }

    isEmpty() {
        return this.size === 0;
    }
}

// --- Linked List-based Queue (Dynamic Size) ---
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedQueue {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (this.rear) this.rear.next = newNode;
        this.rear = newNode;
        if (!this.front) this.front = newNode;
    }

    dequeue() {
        if (!this.front) return "Error: Queue Empty";
        const value = this.front.value;
        this.front = this.front.next;
        if (!this.front) this.rear = null;
        return value;
    }

    peek() {
        return this.front ? this.front.value : "Queue Empty";
    }

    isEmpty() {
        return this.front === null;
    }
}

// ==========================================
// 2. PRIORITY QUEUE IMPLEMENTATIONS
// ==========================================

// --- Min-Heap Priority Queue ---
// Efficiency: Insert O(log n), extractMin O(log n)
class MinHeapPQ {
    constructor() {
        this.heap = [];
    }

    insert(element) {
        this.heap.push(element);
        this.bubbleUp();
    }

    bubbleUp() {
        let index = this.heap.length - 1;
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (this.heap[index] >= this.heap[parentIndex]) break;
            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
            index = parentIndex;
        }
    }

    extractMin() {
        if (this.isEmpty()) return "Error: Empty";
        if (this.heap.length === 1) return this.heap.pop();
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown();
        return min;
    }

    bubbleDown() {
        let index = 0;
        const length = this.heap.length;
        while (true) {
            let left = 2 * index + 1;
            let right = 2 * index + 2;
            let swap = null;

            if (left < length) {
                if (this.heap[left] < this.heap[index]) swap = left;
            }
            if (right < length) {
                if ((swap === null && this.heap[right] < this.heap[index]) ||
                    (swap !== null && this.heap[right] < this.heap[left])) swap = right;
            }

            if (swap === null) break;
            [this.heap[index], this.heap[swap]] = [this.heap[swap], this.heap[index]];
            index = swap;
        }
    }

    isEmpty() { return this.heap.length === 0; }
    peekMin() { return this.isEmpty() ? "Empty" : this.heap[0]; }
}

// --- Ordered Array Priority Queue ---
// Efficiency: Insert O(n), extractMin O(1)
class OrderedArrayPQ {
    constructor() {
        this.items = [];
    }

    insert(element) {
        let added = false;
        for (let i = 0; i < this.items.length; i++) {
            if (element < this.items[i]) {
                this.items.splice(i, 0, element);
                added = true;
                break;
            }
        }
        if (!added) this.items.push(element);
    }

    extractMin() {
        return this.isEmpty() ? "Error: Empty" : this.items.shift();
    }

    peekMin() {
        return this.isEmpty() ? "Empty" : this.items[0];
    }

    isEmpty() { return this.items.length === 0; }
}

// --- TEST RUN ---
console.log("Testing Min-Heap PQ:");
const mhpq = new MinHeapPQ();
mhpq.insert(10); mhpq.insert(5); mhpq.insert(15);
console.log("Min (Expect 5):", mhpq.extractMin());