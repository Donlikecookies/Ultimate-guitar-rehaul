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