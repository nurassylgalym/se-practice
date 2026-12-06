# SIS 06 test cases (written before either version was built)

Application: **Club Seat Desk**. Feature: reserve 1-4 seats for a club event.
These cases are the specification. Both the code-based and the low-code version are run on them,
in this order, starting from an empty reservation list (the state carries from case to case).

Fixed event catalog (fictional): E1 Hack Night, capacity 10, open · E2 Chess Club, capacity 4, open ·
E3 Alumni Talk, capacity 20, closed.

| ID | Category | Name | Event | Seats | Expected status | Expected code | Expected message | Seats left after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Aida | E1 | 2 | CONFIRMED | confirmed | Reserved 2 seat(s). 8 left. | 8 |
| T2 | boundary | Bek | E1 | 4 | CONFIRMED | confirmed | Reserved 4 seat(s). 4 left. | 4 |
| T3 | boundary | Dana | E1 | 5 | REJECTED | invalid_seats | Choose 1 to 4 seats. | 4 |
| T4 | invalid | (empty) | E1 | 1 | REJECTED | invalid_name | Enter a name of 1 to 30 characters. | 4 |
| T5 | repeated | Aida | E1 | 1 | REJECTED | duplicate | This name already has a reservation for this event. | 4 |
| T6 | error | Saule | E3 | 1 | REJECTED | event_closed | Registration for this event is closed. | 20 |
| T7 | boundary | Mira | E1 | 4 | CONFIRMED | confirmed | Reserved 4 seat(s). 0 left. | 0 |
| T8 | error | Timur | E1 | 1 | REJECTED | not_enough_seats | Only 0 seat(s) left. | 0 |
| T9 | invalid | Omar | E9 | 1 | REJECTED | unknown_event | Unknown event. Choose E1, E2 or E3. | - |
| T10 | invalid | Omar | E2 | abc | REJECTED | invalid_seats | Choose 1 to 4 seats. | 4 |
| T11 | boundary | Omar | E2 | 1 | CONFIRMED | confirmed | Reserved 1 seat(s). 3 left. | 3 |
| T12 | boundary | Omar | E2 | 0 | REJECTED | invalid_seats | Choose 1 to 4 seats. | 3 |

Boundaries: seats 1 (T11) and 4 (T2) are the first and last allowed values, 0 (T12) and 5 (T3) are one
past each; T7 fills an event exactly and T8 asks for one seat more than is left.
