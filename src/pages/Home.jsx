import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import StatsStrip from '../components/StatsStrip'
import SectionHeading from '../components/SectionHeading'
import FeatureCard from '../components/FeatureCard'
import TabCard from '../components/TabCard'
import ProPromo from '../components/ProPromo'
import TeamMemberCard from '../components/TeamMemberCard'
import { features } from '../data/features'
import { tabs } from '../data/tabs'
import { team } from '../data/team'

const trendingTabs = [...tabs].sort((a, b) => b.voteCount - a.voteCount).slice(0, 3)

function Home() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <section className="container py-5">
        <div className="row justify-content-center text-center">
          <div className="col-12 col-lg-8">
            <SectionHeading title="Who we are" />
            <p className="lead">
              Since 1998, Ultimate Guitar has become a worldwide online music community, 
              offering over 2000000 tabs, chords and lyrics for guitar, bass and ukulele 
              for more than 30 million people. As a beginner learning open chords or a more 
              advanced musician fine-tuning a backing track, we ensure that key musical 
              resources are clearly visible and not obscured. The Ultimate Guitar Rehaul 
              homepage has been designed by Brix Lander Palac. It was created as an individual 
              project to improve site usability, legibility and ease of access to popular song 
              and feature content.
            </p>
            <Link to="/about" className="btn btn-outline-primary">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <SectionHeading title="What you can do here" subtitle="Everything a guitarist needs to learn and play." />
        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-12 col-sm-6 col-lg-3" key={feature.id}>
              <FeatureCard icon={feature.icon} title={feature.title} description={feature.description} />
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-5">
        <SectionHeading title="Trending tabs" subtitle="The most popular songs right now." />
        <div className="row g-4">
          {trendingTabs.map((tab) => (
            <div className="col-12 col-md-4" key={tab.id}>
              <TabCard tab={tab} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/tabs" className="btn btn-outline-primary">
            See all tabs
          </Link>
        </div>
      </section>

      <ProPromo />

      <section className="container py-5">
        <SectionHeading title="Meet the team" subtitle="The people behind the music." />
        <div className="row g-4">
          {team.map((member) => (
            <div className="col-12 col-sm-6 col-lg-3" key={member.id}>
              <TeamMemberCard member={member} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home