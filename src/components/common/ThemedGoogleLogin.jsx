import { GoogleLogin } from '@react-oauth/google';
import { useTheme } from '@/hooks/useTheme';

/* <GoogleLogin /> that follows the app's light / dark mode.
   - light: Google's "outline" button, dark: Google's "filled_black" button.
   - `key` remounts the button when the theme flips, because Google renders
     it inside an iframe that cannot be restyled afterwards.
   - `color-scheme: light` on the wrapper stops browsers from painting an
     opaque white box behind the iframe when the page itself is dark.
     `display: contents` keeps the wrapper out of the layout. */
export function ThemedGoogleLogin(props) {
  const theme = useTheme();

  return (
    <div style={{ display: 'contents', colorScheme: 'light' }}>
      <GoogleLogin
        key={theme}
        theme={theme === 'dark' ? 'filled_black' : 'outline'}
        shape="pill"
        {...props}
      />
    </div>
  );
}
