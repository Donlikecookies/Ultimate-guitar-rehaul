function TeamMemberCard({ member }) {
  const initials = member.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <div className="card h-100 text-center">
      <div className="card-body">
        <div
          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3 fw-bold fs-3"
          style={{ width: '80px', height: '80px' }}
          aria-hidden="true"
        >
          {initials}
        </div>
        <h3 className="h5 card-title mb-0">{member.name}</h3>
        <p className="text-primary">{member.role}</p>
        <p className="card-text text-secondary">{member.bio}</p>
      </div>
    </div>
  )
}

export default TeamMemberCard