export type BookStatus = "Available" | "Issued" | "Overdue" | "Returned" | "Lost";

export class Book {
  private status: BookStatus = "Available";

  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly author: string
  ) {}

  getStatus(): BookStatus {
    return this.status;
  }

  isAvailable(): boolean {
    return this.status === "Available" || this.status === "Returned";
  }

  issue(): void {
    if (!this.isAvailable()) {
      throw new Error("Book is not available");
    }
    this.status = "Issued";
  }

  markOverdue(): void {
    if (this.status === "Issued") {
      this.status = "Overdue";
    }
  }

  returnBook(): void {
    this.status = "Returned";
  }

  shelve(): void {
    if (this.status === "Returned") {
      this.status = "Available";
    }
  }
}

export class Member {
  private readonly notifications: string[] = [];

  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly maxLoans = 3
  ) {}

  canBorrow(activeLoanCount: number): boolean {
    return activeLoanCount < this.maxLoans;
  }

  notify(message: string): void {
    this.notifications.push(message);
  }

  getNotifications(): string[] {
    return [...this.notifications];
  }
}

export class LoanTransaction {
  public overdue = false;
  public returned = false;

  constructor(
    public readonly id: string,
    public readonly member: Member,
    public readonly book: Book
  ) {}

  setOverdue(flag: boolean): void {
    this.overdue = flag;
    if (flag) {
      this.book.markOverdue();
      this.member.notify(`Overdue: ${this.book.title}`);
    }
  }

  complete(): void {
    this.returned = true;
    this.overdue = false;
    this.book.returnBook();
    this.book.shelve();
  }
}
