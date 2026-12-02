import { useAutoThemeColor } from '@cbtpro/ui';
import WebRouter from './routes/WebRouter';
import { InstallPrompt } from './components/layouts/InstallPrompt';
import '@cbtpro/styles/layout.css';

function App() {
  useAutoThemeColor()

  return (
    <>
      <WebRouter />
      <InstallPrompt />
    </>
  );
}

export default App;
