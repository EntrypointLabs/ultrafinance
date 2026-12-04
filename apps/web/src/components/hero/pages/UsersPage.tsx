import { AVATARS } from '../../../content/avatars'
import { PLATFORM_USERS } from '../../../content/dashboard'
import { AvatarIdentity, KpiCard, PageHeader, TableRow } from './DashboardBuildingBlocks'

const USER_COLUMNS = '1.4fr 1fr .6fr 1fr .8fr'

export function UsersPage() {
  return (
    <>
      <PageHeader title="Users" />
      <div className="kpis">
        <KpiCard label="Users" value="18" change="+2" comparison="this week" />
        <KpiCard label="Verified" value="17" change="94%" comparison="of users" />
        <KpiCard label="Balances (USD)" value="52,794" change="+3.2%" />
        <KpiCard label="Needs Attention" value="2" change="In review" />
      </div>
      <div className="card tbl">
        <TableRow columns={USER_COLUMNS} isHeader>
          <span>User</span>
          <span>Country</span>
          <span>KYC</span>
          <span>Balance (USD)</span>
          <span>Status</span>
        </TableRow>
        {PLATFORM_USERS.map((user, index) => (
          <TableRow key={user.id} columns={USER_COLUMNS}>
            <AvatarIdentity avatar={AVATARS[index]} primary={user.handle} secondary={user.id} />
            <span>{user.country}</span>
            <span>{user.tier}</span>
            <span className="num">{user.balance}</span>
            <span className={user.isActive ? 'ok' : 'pend'}>{user.isActive ? 'Active' : 'In review'}</span>
          </TableRow>
        ))}
      </div>
    </>
  )
}
