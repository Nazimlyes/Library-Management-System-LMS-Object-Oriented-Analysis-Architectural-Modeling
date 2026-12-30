import { Book, LoanTransaction, Member } from "./models";

const member = new Member("M1", "Sara");
const book = new Book("B1", "Domain-Driven Design", "Eric Evans");

book.issue();
const loan = new LoanTransaction("L1", member, book);
loan.setOverdue(true);

console.log("Book status:", book.getStatus());
console.log("Notifications:", member.getNotifications());

loan.complete();
console.log("Book status after return:", book.getStatus());
