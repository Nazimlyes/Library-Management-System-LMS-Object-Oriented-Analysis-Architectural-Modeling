Library Management System 

1. Requirement Analysis

Actors: Member, Librarian, System.

Main Use : Search books, borrow (issue) books, return books, add books or register members, and send overdue alerts.

2. System Architecture Design

Layers:

UI Layer: Screens or CLI where users interact with the app.

Business Logic Layer: Handles rules like checking borrow limits and overdue items.

Domain Layer: Core objects (Book, Member, LoanTransaction).

Data Access Layer: Saves and loads data.

[UI Layer] -> [Business Logic Layer] -> [Domain Layer] -> [Data Access Layer]


3. Object-Oriented Analysis (OOA)

Classes

Book: id, title, author, status | issue(), returnBook(), markLost(), isAvailable().

Member: id, name, maxLoans | canBorrow(count), notify(msg), getNotifications().

LoanTransaction: id, bookId, memberId, overdue, returned | complete(), setOverdue(flag).

CirculationService: issueBook(memberId, bookId), returnBook(memberId, bookId), flagOverdue(loanId).

Class Diagram

classDiagram
    class Book {
        +string id
        +string title
        +string author
        +string status
        +isAvailable() boolean
        +issue() void
        +returnBook() void
    }
    class Member {
        +string id
        +string name
        +number maxLoans
        +canBorrow(count) boolean
        +notify(msg) void
    }
    class LoanTransaction {
        +string id
        +string bookId
        +string memberId
        +boolean overdue
        +complete() void
    }
    Member "1" --> "*" LoanTransaction
    Book "1" --> "*" LoanTransaction


Use Case Diagram

flowchart LR
    Member((Member))
    Librarian((Librarian))
    System((System))

    Member --> UC1([Search Book])
    Member --> UC2([Borrow Book])
    Member --> UC3([Return Book])
    Librarian --> UC4([Add Book / Member])
    System --> UC5([Send Overdue Alert])


Sequence Diagram 1: Borrow Book

sequenceDiagram
    actor Member
    participant UI
    participant Service
    participant Book
    participant Loan

    Member->>UI: Borrow book
    UI->>Service: borrow(memberId, bookId)
    Service->>Book: isAvailable()
    Book-->>Service: true
    Service->>Book: issue()
    Service->>Loan: create loan
    Service-->>UI: done


Sequence Diagram 2: Return Book

sequenceDiagram
    actor Member
    participant UI
    participant Service
    participant Loan
    participant Book

    Member->>UI: Return book
    UI->>Service: returnBook(memberId, bookId)
    Service->>Loan: complete()
    Loan->>Book: returnBook()
    Service-->>UI: done


State Diagram: Book

stateDiagram-v2
    [*] --> Available
    Available --> Issued : issue()
    Issued --> Overdue : overdue
    Issued --> Returned : returnBook()
    Overdue --> Returned : returnBook()
    Returned --> Available : shelved


4. Data, Functional, and Behavioral Modeling

Data Model: One Member can have many LoanTransaction items, and one Book can appear in many LoanTransaction records over time.

Functional Model: Checks if a book is free and if a member is under their limit, updates book/loan state, and sends overdue messages.

Behavioral Model: A Book moves from Available to Issued (or Overdue), then to Returned and back to Available.

5. Abstraction to Implementation (TypeScript)

Look at src/models.ts and src/index.ts to see these classes and flows working in TypeScript.