import { AVATARS } from '../../../content/avatars'
import { TEAM_MEMBERS } from '../../../content/dashboard'
import { AvatarIdentity, InfoMark, PageActionButton, PageHeader, TableRow } from './DashboardBuildingBlocks'

const MEMBER_COLUMNS = '1.7fr 1fr .7fr .8fr 80px'

// TeamPage mirrors the console's Team: the two-factor notice and the members table.
export function TeamPage() {
  return (
    <>
      <PageHeader title="Team">
        <PageActionButton label="+ Invite member" isPrimary />
      </PageHeader>
      <div className="note">
        ⚠ 2 members have two-factor off
        <InfoMark />
      </div>
      <div className="card">
        <TableRow columns={MEMBER_COLUMNS} isHeader>
          <span>Member</span>
          <span>Role</span>
          <span>Two-Factor</span>
          <span>Last Active</span>
          <span>Actions</span>
        </TableRow>
        {TEAM_MEMBERS.map((member, index) => (
          <TableRow key={member.handle} columns={MEMBER_COLUMNS} minHeight={56}>
            <AvatarIdentity
              avatar={AVATARS[index]}
              primary={
                <>
                  {member.handle}
                  {member.isYou && <em className="tag">You</em>}
                </>
              }
              secondary={member.email}
            />
            <span>{member.role}</span>
            <span className={member.hasTwoFactor ? '' : 'bad'}>{member.hasTwoFactor ? 'On' : 'Off'}</span>
            <span className="pend">{member.lastActive}</span>
            {member.isYou ? <span /> : <PageActionButton label="Remove" />}
          </TableRow>
        ))}
      </div>
    </>
  )
}
