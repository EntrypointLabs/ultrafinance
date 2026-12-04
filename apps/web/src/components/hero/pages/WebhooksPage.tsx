import type { Webhook } from '../../../content/dashboard'
import { classNames } from '../../../lib/classNames'
import { PageActionButton, PageHeader, PrimaryWithSecondary, TableRow } from './DashboardBuildingBlocks'

const WEBHOOK_COLUMNS = '1.6fr 1fr .7fr .7fr auto'

interface WebhooksPageProps {
  webhooks: Webhook[]
  onRetry: (webhookIndex: number) => void
}

export function WebhooksPage({ webhooks, onRetry }: WebhooksPageProps) {
  return (
    <>
      <PageHeader title="Webhooks">
        <PageActionButton label="Add endpoint" isPrimary />
      </PageHeader>
      <div className="card">
        <TableRow columns={WEBHOOK_COLUMNS} isHeader>
          <span>Endpoint</span>
          <span>Events</span>
          <span>Status</span>
          <span>Success, 24h</span>
          <span />
        </TableRow>
        {webhooks.map((webhook, index) => (
          <TableRow key={webhook.host} columns={WEBHOOK_COLUMNS} minHeight={44}>
            <PrimaryWithSecondary primary={webhook.host} secondary={webhook.path} />
            <span>{webhook.events}</span>
            <span className={webhook.isHealthy ? 'ok' : 'bad'}>{webhook.isHealthy ? 'Enabled' : 'Failing'}</span>
            <span className={classNames('num', !webhook.isHealthy && 'bad')}>{webhook.successRate}</span>
            {webhook.isHealthy ? (
              <span />
            ) : (
              <button className="mini" type="button" onClick={() => onRetry(index)}>
                Retry
              </button>
            )}
          </TableRow>
        ))}
      </div>
    </>
  )
}
