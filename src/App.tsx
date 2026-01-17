import { useEffect } from 'react';
import './App.css';

function App() {
  useEffect(() => {
    // Redirect to theonex.site immediately
    window.location.href = 'https://www.theonex.site/';
  }, []);

  return (
    <div className="redirect-container">
      <div className="loader"></div>
      <p>กำลังนำท่านไปยัง theonex.site...</p>
      <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>
        หากไม่ redirect อัตโนมัติ{' '}
        <a href="https://www.theonex.site/">คลิกที่นี่</a>
      </p>
    </div>
  );
}

export default App;
