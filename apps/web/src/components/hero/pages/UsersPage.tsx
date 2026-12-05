import { AVATARS } from '../../../content/avatars'
import { PLATFORM_USERS, USER_SUMMARY } from '../../../content/dashboard'
import { AvatarIdentity, CardHeader, KpiCard, PageHeader, Segments, StatusDot, TableRow } from './DashboardBuildingBlocks'

const USER_COLUMNS = '1.3fr 1.2fr .6fr .9fr .9fr .7fr .9fr'

// UsersPage mirrors the console's Users: summary figures and the all users table.
export function UsersPage() {
  return (
    <>
      <PageHeader title="Users" />
      <div className="kpis">
        {USER_SUMMARY.map((summary) => (
          <KpiCard key={summary.label} label={summary.label} value={summary.value} />
        ))}
      </div>
      <div className="card">
        <CardHeader title="All Users">
          <span className="ph-a">
            <span className="search">Search users, IDs or countries</span>
            <Segments options={['All 18', 'In review 2', 'Frozen 0']} selected="All 18" />
          </span>
        </CardHeader>
        <TableRow columns={USER_COLUMNS} isHeader>
          <span>User</span>
          <span>Country</span>
          <span>KYC Tier</span>
          <span>Balance (USD)</span>
          <span>Volume, 30d (USD)</span>
          <span>Status</span>
          <span>Joined</span>
        </TableRow>
        {PLATFORM_USERS.map((user, index) => (
          <TableRow key={user.id} columns={USER_COLUMNS}>
            <AvatarIdentity avatar={AVATARS[index]} primary={user.handle} secondary={user.id} />
            <span>{user.country}</span>
            <span>
              <em className="tag">{user.tier}</em>
            </span>
            <span className="num">{user.balance}</span>
            <span className="num">{user.volume}</span>
            {user.isActive ? <StatusDot label="Active" tone="active" /> : <StatusDot label="In review" tone="review" />}
            <span className="pend">{user.joined}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
