// INTERFACE
interface PaymentMethod {
    pay(amount: number): void;
}

// CLASSES
class GCashPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Paid ₱${amount} using GCash.`);
    }
}

class CardPayment implements PaymentMethod {
    pay(amount: number): void {
        console.log(`Paid ₱${amount} using Card.`);
    }
}

// ABSTRACT CLASS
abstract class Transaction {
    constructor(
        protected transactionId: string,
        protected paymentMethod: PaymentMethod,
        protected amount: number
    ) {}

    printTransaction(): void {
        console.log(`Transaction ID: ${this.transactionId}`);
    }

    abstract process(): void;
}

// INHERITANCE
class OnlineTransaction extends Transaction {
    process(): void {
        this.printTransaction();
        this.paymentMethod.pay(this.amount);
    }
}

// FACTORY METHOD
class PaymentFactory {
    static createPayment(type: string): PaymentMethod {
        if (type === "gcash") return new GCashPayment();
        if (type === "card") return new CardPayment();
        throw new Error("Invalid payment type");
    }
}

// SINGLETON
class TransactionLogger {
    private static instance: TransactionLogger;

    private constructor() {}

    static getInstance(): TransactionLogger {
        if (!TransactionLogger.instance) {
            TransactionLogger.instance = new TransactionLogger();
        }
        return TransactionLogger.instance;
    }

    log(message: string): void {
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