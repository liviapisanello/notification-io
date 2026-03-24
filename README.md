## Push Notifications with Socket.IO

Simple real-time notification project.

---

### How it works

- Backend receives POST `/send`
- Emits `pushNotification` via Socket.IO
- Frontend listens to the event
- Displays:
  - Browser notification
  - Message on screen

---

### Tech stack

- Node.js
- Express
- Socket.IO
- React
