"use strict";
// CLASSES
class GCashPayment {
    pay(amount) {
        console.log(`Paid ₱${amount} using GCash.`);
    }
}
class CardPayment {
    pay(amount) {
        console.log(`Paid ₱${amount} using Card.`);
    }
}
// ABSTRACT CLASS
class Transaction {
    transactionId;
    paymentMethod;
    amount;
    constructor(transactionId, paymentMethod, amount) {
        this.transactionId = transactionId;
        this.paymentMethod = paymentMethod;
        this.amount = amount;
    }
    printTransaction() {
        console.log(`Transaction ID: ${this.transactionId}`);
    }
}
// INHERITANCE
class OnlineTransaction extends Transaction {
    process() {
        this.printTransaction();
        this.paymentMethod.pay(this.amount);
    }
}
// FACTORY METHOD
class PaymentFactory {
    static createPayment(type) {
        if (type === "gcash")
            return new GCashPayment();
        if (type === "card")
            return new CardPayment();
        throw new Error("Invalid payment type");
    }
}
// SINGLETON
class TransactionLogger {
    static instance;
    constructor() { }
    static getInstance() {
        if (!TransactionLogger.instance) {
            TransactionLogger.instance = new TransactionLogger();
        }
        return TransactionLogger.instance;
    }
    log(message) {
        console.log(`[LOG] ${message}`);
    }
}
// TEST RUN
const logger = TransactionLogger.getInstance();
logger.log("System started");
const t1 = new OnlineTransaction("TXN-001", PaymentFactory.createPayment("gcash"), 500);
t1.process();
console.log("----------------");
const t2 = new OnlineTransaction("TXN-002", PaymentFactory.createPayment("card"), 1200);
t2.process();
