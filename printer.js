// ==========================================
// PART 1: THE GENERIC QUEUE CLASS
// ==========================================
// This class defines HOW a queue works (First In, First Out)
class Queue {
    constructor() {
        this.items = [];
    }

    // Add an element to the back of the queue
    enqueue(element) {
        this.items.push(element);
    }

    // Remove the front element from the queue
    dequeue() {
        if (this.isEmpty()) {
            return "Underflow"; // Queue is empty
        }
        return this.items.shift(); // .shift() removes the first item (Index 0)
    }

    // View the front element without removing it
    peek() {
        if (this.isEmpty()) {
            return "No elements in Queue";
        }
        return this.items[0];
    }

    // Check if the queue is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Helper: View all items (for debugging)
    printQueue() {
        return this.items;
    }
}

// ==========================================
// PART 2: THE PRINTER SYSTEM
// ==========================================
// This class uses the Queue to manage actual print jobs
class PrinterQueue {
    constructor() {
        this.queue = new Queue();
    }

    // 1. Add a print job (Name + Pages)
    addJob(user, pages) {
        const job = { user: user, pages: pages };
        this.queue.enqueue(job);
        console.log(`📥 Job added: ${user} - ${pages} pages`);
    }

    // 2. Process (Print) the next job
    processJob() {
        if (this.queue.isEmpty()) {
            console.log("🖨️  Printer is idle. No jobs to process.");
        } else {
            const job = this.queue.dequeue();
            console.log(`✅ Printing: ${job.user}'s document (${job.pages} pages)... DONE.`);
        }
    }

    // 3. View pending jobs
    displayQueue() {
        if (this.queue.isEmpty()) {
            console.log("📭 Queue is empty.");
        } else {
            console.log("\n--- 📋 Pending Print Jobs ---");
            const jobs = this.queue.printQueue();
            jobs.forEach((job, index) => {
                console.log(`${index + 1}. ${job.user} (${job.pages} pages)`);
            });
            console.log("-----------------------------\n");
        }
    }
}

// ==========================================
// PART 3: TESTING THE SOLUTION
// ==========================================

// Create the printer system
const myOfficePrinter = new PrinterQueue();

console.log("=== STARTING PRINTER SIMULATION ===\n");

// Test 1: Add multiple jobs
myOfficePrinter.addJob("Alice", 5);
myOfficePrinter.addJob("Bob", 12);
myOfficePrinter.addJob("Charlie", 3);

// Test 2: View the queue
myOfficePrinter.displayQueue();

// Test 3: Process a few jobs
myOfficePrinter.processJob(); // Should print Alice
myOfficePrinter.processJob(); // Should print Bob

// Test 4: View the queue again (Charlie should be remaining)
myOfficePrinter.displayQueue();

// Test 5: Process remaining job
myOfficePrinter.processJob(); // Should print Charlie

// Test 6: Try to process when empty
myOfficePrinter.processJob(); // Should show idle message