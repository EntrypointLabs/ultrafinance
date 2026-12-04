import { AVATARS } from '../../../content/avatars'
import { TEAM_MEMBERS } from '../../../content/dashboard'
import { AvatarIdentity, PageActionButton, PageHeader, TableRow } from './DashboardBuildingBlocks'

const MEMBER_COLUMNS = '1.6fr 1fr .8fr .8fr'

export function TeamPage() {
  return (
    <>
      <PageHeader title="Team">
        <PageActionButton label="Invite member" isPrimary />
      </PageHeader>
      <div className="card">
        <TableRow columns={MEMBER_COLUMNS} isHeader>
          <span>Member</span>
          <span>Role</span>
          <span>Two-factor</span>
          <span>Last active</span>
        </TableRow>
        {TEAM_MEMBERS.map((member, index) => (
          <TableRow key={member.handle} columns={MEMBER_COLUMNS}>
            <AvatarIdentity avatar={AVATARS[index]} primary={member.handle} secondary={member.email} />
            <span>{member.role}</span>
            <span className={member.hasTwoFactor ? 'ok' : 'bad'}>{member.hasTwoFactor ? 'On' : 'Off'}</span>
            <span className="pend">{member.lastActive}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
