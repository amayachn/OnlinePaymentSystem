# Project Title:
Online Payment System using TypeScript OOP and Design Patterns

# Student Name/s:
Jamaya Althea Reyes

# Course and Section:
IT106 JP1

# Design Patterns Used:

## 1. Singleton Pattern
The Singleton Pattern is used in the TransactionLogger class to ensure that only one instance of the logger exists throughout the system. It is accessed using the getInstance() method.

## 2. Factory Method Pattern
The Factory Method Pattern is used in the PaymentFactory class. It creates different payment method objects (GCashPayment and CardPayment) without exposing the instantiation logic to the client.

# Interface Used:
- PaymentMethod

# Abstract Class Used:
- Transaction

# How to Run:
1. Install Node.js and TypeScript
2. Run: npm install
3. Compile: tsc
4. Run: node dist/app.js

# Expected Output:
[LOG] System started
Transaction ID: TXN-001
Paid ₱500 using GCash.
----------------
Transaction ID: TXN-002
Paid ₱1200 using Card.

# Screenshots:
(Add screenshots of:
- VS Code code
- Terminal compile
- Terminal output)

# Short Reflection:
This activity helped me understand Object-Oriented Programming concepts in TypeScript such as interfaces, abstract classes, and inheritance. It also improved my understanding of design patterns like Factory Method and Singleton, which are useful for creating scalable applications.