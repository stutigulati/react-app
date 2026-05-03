import {
  FiMessageCircle,
  FiRss,
  FiUsers,
  FiHardDrive,
  FiMail,
  FiBriefcase,
} from 'react-icons/fi'

function Placeholder({ title, icon: Icon }) {
  return (
    <div className="page">
      <div className="page-header card page-header--inline">
        <div className="page-header__icon-wrap">
          <Icon className="page-header__icon" aria-hidden />
        </div>
        <div>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="placeholder-grid">
        <article className="card placeholder-tile">
          <h2 className="placeholder-tile__title">Overview</h2>
        </article>
        <article className="card placeholder-tile">
          <h2 className="placeholder-tile__title">Activity</h2>
        </article>
      </div>
    </div>
  )
}

export function Messenger() {
  return <Placeholder title="Messenger" icon={FiMessageCircle} />
}

export function Feed() {
  return <Placeholder title="Feed" icon={FiRss} />
}

export function Collabs() {
  return <Placeholder title="Collabs" icon={FiUsers} />
}

export function Drive() {
  return <Placeholder title="Drive" icon={FiHardDrive} />
}

export function Webmail() {
  return <Placeholder title="Webmail" icon={FiMail} />
}

export function Workgroups() {
  return <Placeholder title="Workgroups" icon={FiBriefcase} />
}
