import { MotionConfig } from 'framer-motion'
import { InteractionSound } from './components/Effects'
import AnimatedBackground from './components/AnimatedBackground'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import { EventSection } from './components/EventSection'
import { expojud } from './data/events'
import {
  Header,
  AssistantRail,
  ScrollRail,
  Divider,
  Footer,
} from './components/Layout'
import {
  Hero,
  Skills,
  Projects,
  Experience,
  Certificates,
  Education,
  Contact,
} from './components/Sections'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <LoadingScreen />
        <AnimatedBackground />
        <CustomCursor />
        <InteractionSound />
        <Header />
        <main>
          <Hero />
          <Divider />
          <Skills />
          <Divider />
          <Projects />
          <Divider />
          <Experience />
          <Divider />
          <EventSection event={expojud} index="04" />
          <Divider />
          <Certificates />
          <Divider />
          <Education />
          <Divider />
          <Contact />
        </main>
        <Footer />
        <AssistantRail />
        <ScrollRail />
      </div>
    </MotionConfig>
  )
}

export default App;
