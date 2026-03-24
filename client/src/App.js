import { useEffect, useState } from 'react';
import io from 'socket.io-client'

const socket = io('http://localhost:3002')

function App() {
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
      if (Notification.permission === 'default' || Notification.permission === 'denied') {
        Notification.requestPermission().then((permission) => {
          if (permission === 'granted') {
            console.log('Notification permission granted');
          } else {
            console.log('Notification permission danied');
          }
        })
      }

      socket.on('pushNotification', (data) => {

        if (Notification.permission === 'granted') {
          new Notification({
            body: data.message
          })
        }

        setNotifications((prev) => 
          [...prev, data]
        )
      })
      return () => {
        socket.off('pushNotification')
      }
    }, [])


    return (
      <div>
        <h1>Push notifications</h1>

        {notifications.map((notif, index) => (
          <p key={index}>{notif.message}</p>
        ))}
      </div>
    )

}

export default App;
