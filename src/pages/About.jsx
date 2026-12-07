import PageHeader from '../components/PageHeader'
import StatsStrip from '../components/StatsStrip'
import SectionHeading from '../components/SectionHeading'
import TeamMemberCard from '../components/TeamMemberCard'
import { team } from '../data/team'

function About() {
  return (
    <>
      <PageHeader title="About us" subtitle="How a bedroom hobby became a home for guitarists everywhere." />

      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-lg-8">
            <h2 className="fw-bold">Our story</h2>
            <p>
              In 1998, our founder couldn't find the tabs for a favourite song, so he wrote his own and shared it
              online. People wanted more, and the site grew from that single upload.
            </p>
            <p>
              Today the library covers every genre, with official transcriptions, practice tools and a huge
              community of players helping each other learn.
            </p>
          </div>
        </div>
      </div>

      <StatsStrip />

      <section className="container py-5">
        <SectionHeading title="The team" subtitle="Placeholder team members for this student redesign." />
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

export default About