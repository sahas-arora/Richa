import { useState } from 'react';
import { Home } from './pages/Home';
import { Splash } from './pages/Splash';

const App = (): JSX.Element => {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash ? (
        <Splash onFinish={() => setShowSplash(false)} />
      ) : (
        <Home />
      )}
    </>
  );
}
export default App;