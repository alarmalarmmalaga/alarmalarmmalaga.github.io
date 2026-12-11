// src/App.jsx
import styles from './App.module.css';
import Hero from './sections/Hero/Hero';
import Music from './sections/Music/Music';
import Tour from './sections/Tour/Tour';
import SocialFeed from './sections/SocialFeed/SocialFeed';
import Video from './sections/Video/Video';
import Releases from './sections/Releases/Releases';
import Bio from './sections/Bio/Bio.jsx';
import EPK from './sections/EPK/EPK';
import Booking from './sections/Booking/Booking';
import Album from './sections/Album/Album';
import Footer from './components/Footer/Footer';
import LanguageToggle from './components/LanguageToggle';
import { useSite } from './context/SiteContext';

const PAGES = { epk: EPK, booking: Booking, album: Album };

function App() {
  const { route } = useSite();
  const Page = PAGES[route.page];

  return (
    <div className={styles.container}>
      <LanguageToggle />
      {Page ? (
        <main>
          <Page />
        </main>
      ) : (
        <>
          <Hero />
          <main>
            <Music />
            <Tour />
            <Releases />
            <SocialFeed />
            <Bio />
            <Video />
          </main>
        </>
      )}
      <Footer />
    </div>
  );
}

export default App;
